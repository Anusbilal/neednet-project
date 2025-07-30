import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { onSignIn } from "~/services/auth.service";
import type { TUser } from "~/types/auth.types";
import { signInSchema } from "~/validation/auth.schema";

const useLogin = () => {
	const [showPassword, setShowPassword] = useState(false);
	const [userData, setUserData] = useState<Partial<TUser>>({});
	const { startLoading, stopLoading } = useLoading();
	const [fieldErrors, setFieldErrors] = useState<Partial<TUser> | null>({});
	const navigate = useNavigate();

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setUserData((prev) => ({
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

			validateWithZod(signInSchema, userData);

			signInUserMutation.mutate(userData);
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TUser);
		}
	};

	const signInUserMutation = useMutation({
		mutationFn: onSignIn,
		onMutate: startLoading,
		onSuccess: (data) => {
			if (data) {
				if (data.role === "restaurant") {
					navigate("/restaurant/home");
				} else {
					navigate("/rider/home");
				}

				setUserData({});
				toast.success("Login successfully.");
			}
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	return {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		userData,
		navigate,
		fieldErrors,
	};
};
export default useLogin;
