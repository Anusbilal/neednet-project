import { useState } from "react";
import { useNavigate } from "react-router";
import type { TUser } from "~/types/user.types";

const useLogin = () => {
	const [showPassword, setShowPassword] = useState(true);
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

	const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setUserData({});
		}, 4000);

		console.log({ userData });
	};

	return {
		setShowPassword,
		showPassword,
		handleLogin,
		handleChange,
		userData,
		setUserData,
		loading,
		navigate,
	};
};
export default useLogin;
