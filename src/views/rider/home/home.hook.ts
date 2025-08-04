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

	const onUpdateTask = (updatedTasks: TTask[]) => {
		queryClient.setQueryData(
			["rider-home/tasks"],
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
