import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router";
import type { TSelectPlace } from "~/components/inputs/CustomPlacesAutocomplete";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { generateTaskId, generateTrackingId } from "~/helper/utils";
import { useLoading } from "~/hooks";
import { addOrUpdateTask, updateTask } from "~/services/task.service";
import type { TTask } from "~/types/tasks.types";
import { createTaskSchema } from "~/validation/task.schema";

const useRestaurantTask = () => {
	const [taskData, setTaskData] = useState<Partial<TTask>>({
		task_id: generateTaskId(),
		status: "pending",
		tracking_id: generateTrackingId(),
	});
	const navigate = useNavigate();
	const { pathname, state } = useLocation();
	const { startLoading, stopLoading } = useLoading();

	const [fieldErrors, setFieldErrors] = useState<Partial<TTask> | null>(null);
	const isCreate = pathname.includes("create-task");

	useEffect(() => {
		if (state) {
			setTaskData((prev) => ({
				...prev,
				...state,
				task_id: state.task_id ?? prev.task_id,
				status: state.status ?? prev.status,
				tracking_id: state.tracking_id ?? prev.tracking_id,
			}));
		}
	}, [state]);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setTaskData((prev) => ({
			...prev,
			[event.target.name]: event.target.value,
		}));

		setFieldErrors((prevErrors) => {
			if (!prevErrors) return null;
			return {
				...prevErrors,
				[event.target.name]: undefined,
			};
		});
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			const payload: Partial<TTask> = {
				...taskData,
				price: Number(taskData.price || 0),
				tip: Number(taskData.tip || 0),
				items_count: Number(taskData.items_count || 0),
				pickup_time: new Date(taskData.pickup_time as Date).toISOString(),
				dropoff_time: new Date(taskData.dropoff_time as Date).toISOString(),
			};

			validateWithZod(createTaskSchema, payload);

			taskMutation.mutate(payload);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TTask);
		}
	};

	const taskMutation = useMutation({
		mutationFn: addOrUpdateTask,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				setTaskData({});
				navigate("/restaurant/home");
				toast.success(`Task ${isCreate ? "created" : "updated"} successfully`);
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	const handleSelectPlace = (data: TSelectPlace) => {
		setTaskData((prev) => ({
			...prev,
			customer_locations: {
				lat: data.lat,
				lng: data.lng,
				place_id: data.place_id,
			},
			customer_address: data.address,
			customer_city: data?.city,
		}));
	};
	const handleDatePicker = (date: Date | null, name: string) => {
		if (date) {
			setTaskData((prev) => ({
				...prev,
				[name]: date,
			}));
		}
	};

	const handleCancelTask = () => {
		updateTaskMutation.mutate({
			id: taskData.id,
			status: "cancelled",
		});
	};

	const updateTaskMutation = useMutation({
		mutationFn: updateTask,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				navigate("/restaurant/home");
				toast.success("Task cancelled succesfully.");
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	const isSubmitDisabled =
		!isCreate && taskData.status !== "pending" && taskData.status !== "expired";

	return {
		handleSubmit,
		handleChange,
		taskData,
		navigate,
		isCreate,
		handleDatePicker,
		fieldErrors,
		handleSelectPlace,
		isSubmitDisabled,
		state,
		handleCancelTask,
	};
};
export default useRestaurantTask;
