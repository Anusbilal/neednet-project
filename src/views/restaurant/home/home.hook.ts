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

	const onUpdateTask = (updatedTasks: TTask[]) => {
		queryClient.setQueryData(
			["restaurant-home/tasks", selectedFilter],
			(oldData: InfiniteData<TGetTask>) => {
				if (!oldData) return oldData;

				const updatedPages = oldData.pages.map((page) => {
					const pageTaskIds = new Set(page.tasks.map((t) => t.id));
					const anyUpdated = updatedTasks.some((t) => pageTaskIds.has(t.id));

					if (anyUpdated) {
						const updatedPageTasks = page.tasks.map((task) => {
							const updated = updatedTasks.find((ut) => ut.id === task.id);
							return updated ?? task;
						});

						return {
							...page,
							tasks: updatedPageTasks,
						};
					}

					return page;
				});

				return {
					...oldData,
					pages: updatedPages,
				};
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
