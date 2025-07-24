import { useState } from "react";
import { useNavigate } from "react-router";
import type { TUser } from "~/types/auth.types";

const useLogin = () => {
	const [showPassword, setShowPassword] = useState(false);
	const [userData, setUserData] = useState<Partial<TUser>>({});
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TUser>>>) =>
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
			navigate(
				userData?.user_name === "restaurant@gmail.com"
					? "/restaurant/home"
					: "/rider/home",
			);

			setUserData({});
		}, 4000);

		console.log({ userData });
	};

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		userData,
		setUserData,
		loading,
		navigate,
	};
};
export default useLogin;
