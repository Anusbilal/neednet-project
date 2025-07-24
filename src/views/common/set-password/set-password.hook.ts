import { useState } from "react";
import { useNavigate } from "react-router";
import type { TSetPassword } from "~/types/auth.types";

const useSetPassword = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
		newPassword: false,
	});
	const [setPasswordData, setSetPasswordData] = useState<Partial<TSetPassword>>(
		{},
	);
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TSetPassword>>>) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setter((prev) => ({
				...prev,
				[event.target.name]: event.target.value,
			}));
		};

	const handleSetPassword = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setSetPasswordData({});
			navigate("/login");
		}, 4000);

		console.log({ setPasswordData });
	};

	return {
		setShowPassword,
		showPassword,
		handleSetPassword,
		handleChange,
		setPasswordData,
		setSetPasswordData,
		loading,
		navigate,
	};
};
export default useSetPassword;
