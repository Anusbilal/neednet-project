import { useMutation, useQuery } from "@tanstack/react-query";
import { confirmPasswordReset, verifyPasswordResetCode } from "firebase/auth";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useSearchParams } from "react-router";
import { auth } from "~/firebase";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import type { TSetPassword } from "~/types/auth.types";
import { setPasswordSchema } from "~/validation/auth.schema";

const useSetPassword = () => {
	const [showPassword, setShowPassword] = useState({
		newPassword: false,
		confirmPassword: false,
	});
	const [setPasswordData, setSetPasswordData] = useState<Partial<TSetPassword>>(
		{},
	);
	const { startLoading, stopLoading, startPageLoading, stopPageLoading } =
		useLoading();
	const [fieldErrors, setFieldErrors] = useState<Partial<TSetPassword> | null>(
		{},
	);
	const navigate = useNavigate();
	const [searchParams] = useSearchParams();
	const oobCode = searchParams.get("oobCode");

	const { data, isError, error, isLoading } = useQuery({
		queryKey: ["verifyPasswordResetCode", oobCode],
		queryFn: () => verifyPasswordResetCode(auth, oobCode!),
		enabled: !!oobCode,
		retry: false,
	});

	useEffect(() => {
		if (isError) {
			handleFirebaseError(error);
		}
	}, [isError, error]);

	const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		setSetPasswordData((prev) => ({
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

	const handleSetPassword = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!data || !oobCode) {
			toast.error("Invalid or expired reset link.");
			return;
		}

		try {
			setFieldErrors(null);

			validateWithZod(setPasswordSchema, setPasswordData);

			setPasswordMutation.mutate();
		} catch (validationErrors) {
			setFieldErrors(validationErrors as TSetPassword);
		}
	};

	const setPasswordMutation = useMutation({
		mutationFn: () =>
			confirmPasswordReset(auth, oobCode!, setPasswordData.new_password!),
		onMutate: startLoading,
		onSuccess: () => {
			toast.success("Password reset successfully.");
			navigate("/login");
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	if (isLoading) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	return {
		setShowPassword,
		showPassword,
		handleSetPassword,
		handleChange,
		setPasswordData,
		navigate,
		fieldErrors,
	};
};
export default useSetPassword;
