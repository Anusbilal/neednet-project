import {
	useInfiniteQuery,
	useQueryClient,
	type InfiniteData,
} from "@tanstack/react-query";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { auth } from "~/firebase";
import { useLoading } from "~/hooks";
import { getRealTimeTasks } from "~/services/task.service";
import type { TGetTask, TTask } from "~/types/tasks.types";

const useRestaurantHome = () => {
	const [selectedFilter, setSelectedFilter] = useState("all");
	const { startPageLoading, stopPageLoading } = useLoading();
	const navigate = useNavigate();
	const listenersRef = useRef<(() => void)[]>([]);
	const queryClient = useQueryClient();

	const { data, fetchNextPage, hasNextPage, isLoading, isFetchingNextPage } =
		useInfiniteQuery({
			queryKey: ["restaurant-home/tasks", selectedFilter],
			queryFn: ({
				pageParam,
			}: {
				pageParam?: QueryDocumentSnapshot<DocumentData>;
			}) =>
				getRealTimeTasks({
					pageParam,
					statusFilter: selectedFilter === "all" ? undefined : selectedFilter,
					restaurant_id: auth.currentUser?.uid,
					onUpdate: onUpdateTask,
				}).then((res) => {
					listenersRef.current.push(res.unsubscribe);
					return res;
				}),

			getNextPageParam: (lastPage) =>
				lastPage.isLastPage ? undefined : lastPage.lastDoc,
			initialPageParam: undefined,
		});

	const onUpdateTask = (changes?: { type: string; task: TTask }[]) => {
		queryClient.setQueryData(
			["restaurant-home/tasks", selectedFilter],
			(oldData: InfiniteData<TGetTask>) => {
				if (!oldData) return oldData;

				const updatedPages = oldData.pages.map((page) => {
					let tasks = [...page.tasks];

					changes?.forEach(({ type, task }) => {
						if (type === "added") {
							if (!tasks.find((t) => t.id === task.id)) {
								tasks = [task, ...tasks];
							}
						} else if (type === "modified") {
							tasks = tasks.map((t) => (t.id === task.id ? task : t));
						} else if (type === "removed") {
							tasks = tasks.filter((t) => t.id !== task.id);
						}
					});

					return { ...page, tasks };
				});

				return { ...oldData, pages: updatedPages };
			},
		);
	};

	useEffect(() => {
		return () => {
			listenersRef.current.forEach((unsub) => unsub());
			listenersRef.current = [];
		};
	}, [selectedFilter]);

	if (isLoading) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	return {
		selectedFilter,
		setSelectedFilter,
		filteredData: data?.pages.flatMap((page) => page.tasks),
		navigate,
		hasNextPage,
		fetchNextPage,
		isFetchingNextPage,
	};
};
export default useRestaurantHome;
