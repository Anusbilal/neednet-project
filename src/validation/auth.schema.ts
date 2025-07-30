import z from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const signInSchema = z.object({
	user_name: z.email(ERROR_MESSAGES.email),
	password: z
		.string({ error: ERROR_MESSAGES.paswordRequired })
		.min(6, ERROR_MESSAGES.password),
});
