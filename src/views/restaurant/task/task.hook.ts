import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import type { TTask } from "~/types/tasks.types";

const useRestaurantTask = () => {
	const [taskData, setTaskData] = useState<Partial<TTask>>({});
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);
	const { pathname, state } = useLocation();

	const isCreate = pathname.includes("create-task");

	useEffect(() => {
		if (state) {
			setTaskData({
				...state,
				customer_phone: state.customer_phone.replace(/[^0-9]/g, ""),
			});
		}
	}, [state]);

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TTask>>>) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setter((prev) => ({
				...prev,
				[event.target.name]: event.target.value,
			}));
		};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setTaskData({});
			navigate("/restaurant/home");
		}, 4000);

		console.log({ taskData });
	};

	const handleDatePicker = (date: Date | null, name: string) => {
		if (date) {
			setTaskData((prev) => ({
				...prev,
				[name]: date,
			}));
		}
	};

	return {
		handleSubmit,
		handleChange,
		taskData,
		setTaskData,
		loading,
		navigate,
		isCreate,
		handleDatePicker,
	};
};
export default useRestaurantTask;
