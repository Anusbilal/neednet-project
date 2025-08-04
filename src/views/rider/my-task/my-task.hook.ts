import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { STATUS_MAPPING } from "~/constant/dummy.constant";
import { auth } from "~/firebase";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { getTasks, updateTask } from "~/services/task.service";
import type { TTask } from "~/types/tasks.types";

const useMyTask = () => {
	const [selectedFilter, setSelectedFilter] = useState("all");
	const { startPageLoading, stopPageLoading } = useLoading();
	const navigate = useNavigate();

	const {
		data,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		isLoading,
		refetch,
	} = useInfiniteQuery({
		queryKey: ["rider/my-tasks", selectedFilter],
		queryFn: ({
			pageParam,
		}: {
			pageParam?: QueryDocumentSnapshot<DocumentData>;
		}) =>
			getTasks({
				pageParam,
				status: selectedFilter !== "all" ? selectedFilter : undefined,
				assigned_to: auth?.currentUser?.uid,
			}),
		getNextPageParam: (lastPage) =>
			lastPage.isLastPage ? undefined : lastPage.lastDoc,
		initialPageParam: undefined,
	});

	const handleUpdateTask = (taskData: TTask) => {
		if (
			taskData &&
			taskData?.status === "pickup" &&
			taskData.delivered_to === "Leave at the door"
		) {
			toast.error("Please upload delivery proof.");
			navigate("/rider/task-details", {
				state: taskData,
			});
			return;
		}

		updateTaskMutation.mutate({
			id: taskData.id,
			status: STATUS_MAPPING[taskData.status!],
			delivery_proof_url: taskData?.delivery_proof_url,
		});
	};

	const updateTaskMutation = useMutation({
		mutationFn: updateTask,
		onSuccess: (data) => {
			if (data) {
				refetch();
				toast.success("Task status updated succesfully.");
			}
		},
		onError: handleFirebaseError,
	});

	if (isLoading || updateTaskMutation?.isPending) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	return {
		selectedFilter,
		setSelectedFilter,
		filteredData: data?.pages.flatMap((page) => page.tasks),
		navigate,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		handleUpdateTask,
	};
};
export default useMyTask;
