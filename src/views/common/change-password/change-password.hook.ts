import { useState } from "react";
import { useNavigate } from "react-router";
import type { TChangePassword } from "~/types/auth.types";

const useChangePassword = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
		newPassword: false,
	});
	const [changePasswordData, setChangePasswordData] = useState<
		Partial<TChangePassword>
	>({});
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleChange =
		(setter: React.Dispatch<React.SetStateAction<Partial<TChangePassword>>>) =>
		(event: React.ChangeEvent<HTMLInputElement>) => {
			setter((prev) => ({
				...prev,
				[event.target.name]: event.target.value,
			}));
		};

	const handleChangePassword = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			setChangePasswordData({});
			navigate(-1);
		}, 4000);

		console.log({ changePasswordData });
	};

	return {
		setShowPassword,
		showPassword,
		handleChangePassword,
		handleChange,
		changePasswordData,
		setChangePasswordData,
		loading,
		navigate,
	};
};
export default useChangePassword;
