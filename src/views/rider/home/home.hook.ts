import {
	useInfiniteQuery,
	useMutation,
	useQueryClient,
	type InfiniteData,
} from "@tanstack/react-query";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { getRealTimeTasks, updateTask } from "~/services/task.service";
import type { TGetTask, TTask } from "~/types/tasks.types";

const useRiderHome = () => {
	const { startPageLoading, stopPageLoading, startLoading, stopLoading } =
		useLoading();
	const listenersRef = useRef<(() => void)[]>([]);
	const queryClient = useQueryClient();

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isLoading,
		isFetchingNextPage,
		refetch,
	} = useInfiniteQuery({
		queryKey: ["rider-home/tasks"],
		queryFn: ({
			pageParam,
		}: {
			pageParam?: QueryDocumentSnapshot<DocumentData>;
		}) =>
			getRealTimeTasks({
				pageParam,
				statusFilter: "pending",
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
			["rider-home/tasks"],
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
	}, []);

	const updateStatusMutation = useMutation({
		mutationFn: updateTask,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				refetch();
				toast.success("Task assigned succesfully.");
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	if (isLoading || updateStatusMutation?.isPending) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	return {
		filteredData: data?.pages.flatMap((page) => page.tasks),
		hasNextPage,
		fetchNextPage,
		isFetchingNextPage,
		updateStatusMutation,
	};
};
export default useRiderHome;
