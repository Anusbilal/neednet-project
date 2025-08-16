import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import { STATUS_MAPPING } from "~/constant/dummy.constant";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { getRestaurantByID } from "~/services/restaurant.service";
import { updateTask } from "~/services/task.service";
import type { TTask } from "~/types/tasks.types";

const useRiderTaskDetails = () => {
	const navigate = useNavigate();
	const { startPageLoading, stopPageLoading, startLoading, stopLoading } =
		useLoading();

	const { state } = useLocation();

	const [taskData, setTaskData] = useState<Partial<TTask>>({});

	const { data, isLoading } = useQuery({
		queryKey: [`restaurant/${state?.restaurant_id}`, state?.restaurant_id],
		queryFn: () => getRestaurantByID(state?.restaurant_id ?? ""),
		enabled: !!state?.restaurant_id,
	});

	useEffect(() => {
		if (state) {
			setTaskData(state);
		}
	}, [state]);

	const handleUpdateTask = () => {
		if (
			taskData &&
			taskData?.status === "pickup" &&
			taskData.delivered_to === "Leave at the door" &&
			!taskData?.delivery_proof_url
		) {
			toast.error("Please upload delivery proof.");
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
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				navigate(-1);
				toast.success("Task updated succesfully.");
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	if (isLoading) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	const getDirection = (address?: string, place_id?: string) => {
		if (!place_id || !address) {
			toast.error("No location found.");
			return;
		}
		const origin = "Current Location";
		const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
			origin,
		)}&destination=${encodeURIComponent(
			address,
		)}&destination_place_id=${place_id}`;

		window.open(url, "_blank");
	};

	return {
		navigate,
		setTaskData,
		taskData,
		restaurantData: data,
		handleUpdateTask,
		state,
		getDirection,
	};
};
export default useRiderTaskDetails;
