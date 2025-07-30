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
		confrim_password: z
			.string({ error: ERROR_MESSAGES.confirmPaswordRequired })
			.min(6, ERROR_MESSAGES.confrim_password),
	})
	.refine((data) => data.password === data.confrim_password, {
		message: ERROR_MESSAGES.passwordMismatch,
		path: ["confrim_password"],
	});
