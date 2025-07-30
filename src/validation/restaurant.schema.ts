import z from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const createRestaurantSchema = z
	.object({
		name: z
			.string({ error: ERROR_MESSAGES.name })
			.min(4, ERROR_MESSAGES.nameLeast),
		address: z.string({ error: ERROR_MESSAGES.address }),
		location: z.object(
			{
				lat: z.number(),
				lng: z.number(),
			},
			{
				error: ERROR_MESSAGES.locationRequired,
			},
		),
		email: z.email(ERROR_MESSAGES.email),
		contact_person: z.string({ error: ERROR_MESSAGES.contact_person }),
		password: z
			.string({ error: ERROR_MESSAGES.paswordRequired })
			.min(6, ERROR_MESSAGES.password),
		confrim_password: z
			.string({ error: ERROR_MESSAGES.confirmPaswordRequired })
			.min(6, ERROR_MESSAGES.confrim_password),
	})
	.refine((data) => data.password === data.confrim_password, {
		message: ERROR_MESSAGES.passwordMismatch,
		path: ["confrim_password"],
	});
