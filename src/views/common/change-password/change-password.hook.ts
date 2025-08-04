import { useMutation } from "@tanstack/react-query";
import type { FirebaseError } from "firebase/app";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { changePassword } from "~/services/auth.service";
import type { TChangePassword } from "~/types/auth.types";
import { changePasswordSchema } from "~/validation/auth.schema";

const useChangePassword = () => {
	const [showPassword, setShowPassword] = useState({
		password: false,
		confirmPassword: false,
		newPassword: false,
	});
	const [changePasswordData, setChangePasswordData] = useState<
		Partial<TChangePassword>
	>({});

	const { startLoading, stopLoading } = useLoading();
	const [fieldErrors, setFieldErrors] =
		useState<Partial<TChangePassword> | null>({});

	const navigate = useNavigate();

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setChangePasswordData((prev) => ({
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

	const handleChangePassword = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldErrors(null);

			validateWithZod(changePasswordSchema, changePasswordData);

			changePasswordMutation.mutate(changePasswordData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TChangePassword);
		}
	};

	const changePasswordMutation = useMutation({
		mutationFn: changePassword,
		onMutate: startLoading,
		onSuccess: () => {
			setChangePasswordData({});
			navigate(-1);
			toast.success("Password changed successfully.");
		},
		onError: (error) => {
			const err = error as FirebaseError;
			if (
				err.code === "auth/invalid-credential" &&
				err.name === "FirebaseError"
			) {
				setFieldErrors({
					password: "Password do not match.",
				});
			}
			handleFirebaseError(error);
		},
		onSettled: stopLoading,
	});

	return {
		setShowPassword,
		showPassword,
		handleChangePassword,
		handleChange,
		changePasswordData,
		fieldErrors,
		navigate,
	};
};
export default useChangePassword;
