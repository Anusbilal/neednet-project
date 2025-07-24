import { useState } from "react";
import { useNavigate } from "react-router";
import type { TRider } from "~/types/rider.types";

const useRiderRegistration = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
	});
	const [riderData, setRiderData] = useState<Partial<TRider>>({});
	const navigate = useNavigate();
	const [loading, setLoading] = useState(false);

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TRider>>>) =>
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
			setRiderData({});
			navigate("/rider/home");
		}, 4000);

		console.log({ riderData });
	};

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		riderData,
		setRiderData,
		loading,
		navigate,
	};
};
export default useRiderRegistration;
