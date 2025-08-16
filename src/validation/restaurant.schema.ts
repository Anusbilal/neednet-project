import z from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const createRestaurantSchema = z
	.object({
		name: z
			.string({ error: ERROR_MESSAGES.name })
			.min(4, ERROR_MESSAGES.nameLeast)
			.regex(/^[^\d]*$/, { message: ERROR_MESSAGES.nameNoNumber }),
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
		contact_person: z
			.string({ error: ERROR_MESSAGES.contact_person })
			.regex(/^[^\d]*$/, { message: ERROR_MESSAGES.nameNoNumber }),
		password: z
			.string({ error: ERROR_MESSAGES.paswordRequired })
			.min(6, ERROR_MESSAGES.password),
		confirm_password: z
			.string({ error: ERROR_MESSAGES.confirmPaswordRequired })
			.min(6, ERROR_MESSAGES.confirm_password),
	})
	.refine((data) => data.password === data.confirm_password, {
		message: ERROR_MESSAGES.passwordMismatch,
		path: ["confirm_password"],
	});

export const updateRestaurantSchema = z.object({
	name: z
		.string({ error: ERROR_MESSAGES.name })
		.min(4, ERROR_MESSAGES.nameLeast)
		.regex(/^[^\d]*$/, { message: ERROR_MESSAGES.nameNoNumber }),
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
	contact_person: z
		.string({ error: ERROR_MESSAGES.contact_person })
		.regex(/^[^\d]*$/, { message: ERROR_MESSAGES.nameNoNumber }),
});
