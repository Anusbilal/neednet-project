import z from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const signInSchema = z.object({
	user_name: z.email(ERROR_MESSAGES.email),
	password: z
		.string({ error: ERROR_MESSAGES.paswordRequired })
		.min(6, ERROR_MESSAGES.password),
});

export const resetPasswordSchema = z.object({
	email: z.email(ERROR_MESSAGES.email),
});

export const setPasswordSchema = z
	.object({
		new_password: z
			.string({ error: ERROR_MESSAGES.newPaswordRequired })
			.min(6, ERROR_MESSAGES.newPassword),
		confirm_password: z
			.string({ error: ERROR_MESSAGES.confirmPaswordRequired })
			.min(6, ERROR_MESSAGES.confirm_password),
	})
	.refine((data) => data.new_password === data.confirm_password, {
		message: ERROR_MESSAGES.passwordMismatch,
		path: ["confirm_password"],
	});

export const changePasswordSchema = z
	.object({
		password: z
			.string({ error: ERROR_MESSAGES.paswordRequired })
			.min(6, ERROR_MESSAGES.password),
		new_password: z
			.string({ error: ERROR_MESSAGES.newPaswordRequired })
			.min(6, ERROR_MESSAGES.newPassword),
		confirm_password: z
			.string({ error: ERROR_MESSAGES.confirmPaswordRequired })
			.min(6, ERROR_MESSAGES.confirm_password),
	})
	.refine((data) => data.new_password === data.confirm_password, {
		message: ERROR_MESSAGES.passwordMismatch,
		path: ["confirm_password"],
	});
