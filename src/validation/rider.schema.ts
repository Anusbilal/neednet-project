import z from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const createRiderSchema = z
	.object({
		name: z
			.string({ error: ERROR_MESSAGES.name })
			.min(4, ERROR_MESSAGES.nameLeast),
		address: z.string({ error: ERROR_MESSAGES.address }),
		vehicle_number: z.string({ error: ERROR_MESSAGES.vehicleNumber }),
		vehicle_type: z.string({ error: ERROR_MESSAGES.vehicleType }),
		// payment_method: z.string({ error: ERROR_MESSAGES.paymentMethod }),
		// payment_handle: z.string({ error: ERROR_MESSAGES.paymentHandle }),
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
		phone: z
			.string({ error: ERROR_MESSAGES.phone })
			.min(11, ERROR_MESSAGES.phoneLeast),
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

export const updateRiderSchema = z.object({
	name: z
		.string({ error: ERROR_MESSAGES.name })
		.min(4, ERROR_MESSAGES.nameLeast),
	address: z.string().min(1, ERROR_MESSAGES.address),
	vehicle_number: z.string().min(1, ERROR_MESSAGES.vehicleNumber),
	vehicle_type: z.string().min(1, ERROR_MESSAGES.vehicleType),
	payment_method: z.string().min(1, ERROR_MESSAGES.paymentMethod),
	payment_handle: z.string().min(1, ERROR_MESSAGES.paymentHandle),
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
	phone: z
		.string({ error: ERROR_MESSAGES.phone })
		.min(11, ERROR_MESSAGES.phoneLeast),
});
