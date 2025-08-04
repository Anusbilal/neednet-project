import { useMutation } from "@tanstack/react-query";
import { sendPasswordResetEmail } from "firebase/auth";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { auth } from "~/firebase";
import { validateWithZod } from "~/helper/error-handling";
import { handleFirebaseError } from "~/helper/handleFirebaseError";
import { useLoading } from "~/hooks";
import { resetPasswordSchema } from "~/validation/auth.schema";

const useResetPassword = () => {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const { startLoading, stopLoading } = useLoading();
	const [fieldError, setFieldError] = useState<string | null>(null);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			setFieldError(null);

			validateWithZod(resetPasswordSchema, { email });

			resetPasswordMutation.mutate();
		} catch (validationErrors) {
			setFieldError(validationErrors as string);
		}
	};

	const resetPasswordMutation = useMutation({
		mutationFn: () => sendPasswordResetEmail(auth, email),
		onMutate: startLoading,
		onSuccess: () => {
			toast.success(
				"If the email is registered, you’ll receive a password reset link.",
			);
			setEmail("");
		},
		onError: handleFirebaseError,
		onSettled: stopLoading,
	});

	return {
		handleSubmit,
		setEmail,
		email,
		navigate,
		fieldError,
		setFieldError,
	};
};
export default useResetPassword;
