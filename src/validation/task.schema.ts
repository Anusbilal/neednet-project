import { z } from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";
import { addMinutes, isAfter } from "date-fns";

export const createTaskSchema = z
	.object({
		task_id: z.string().min(1, ERROR_MESSAGES.taskIdRequired),
		customer_name: z
			.string()
			.min(1, ERROR_MESSAGES.customerNameRequired)
			.regex(/^[^\d]*$/, { message: ERROR_MESSAGES.nameNoNumber }),
		customer_phone: z
			.string({ error: ERROR_MESSAGES.customerPhoneRequired })
			.min(10, ERROR_MESSAGES.phoneLeast),
		customer_email: z.email(ERROR_MESSAGES.email).optional().or(z.literal("")),
		customer_address: z.string().min(1, ERROR_MESSAGES.customerAddressRequired),
		customer_locations: z.object(
			{
				lat: z.number(),
				lng: z.number(),
			},
			{
				error: ERROR_MESSAGES.locationRequired,
			},
		),
		customer_apt_suite_building: z
			.string()
			.min(1, ERROR_MESSAGES.customerAptSuiteBuilding),
		items_count: z
			.number({ error: ERROR_MESSAGES.itemRequired })
			.min(1, ERROR_MESSAGES.itemsCountRequired),
		price: z
			.number({ error: ERROR_MESSAGES.priceRequired })
			.min(0, ERROR_MESSAGES.pricePositive),
		tip: z.number().min(0, ERROR_MESSAGES.tipRequired).default(0),
		instruction: z.string().min(1, ERROR_MESSAGES.instructionRequired),
		pickup_time: z.iso.datetime({ error: ERROR_MESSAGES.pickupTime }),
		dropoff_time: z.iso.datetime({ error: ERROR_MESSAGES.dropoffTime }),
		delivered_to: z.string({ error: ERROR_MESSAGES.deliveredToRequired }),
		status: z.string().default("pending"),
		customer_city: z.string({ error: ERROR_MESSAGES.cityRequired }),
	})
	.superRefine((data, ctx) => {
		const now = new Date();
		const pickup = new Date(data.pickup_time);
		const dropoff = new Date(data.dropoff_time);

		if (!isAfter(pickup, addMinutes(now, 15))) {
			ctx.addIssue({
				code: "custom",
				message: "Pickup time must be at least 15 minutes from now",
				path: ["pickup_time"],
			});
		}

		if (!isAfter(dropoff, pickup)) {
			ctx.addIssue({
				code: "custom",
				message: "Drop-off time must be later than pickup time",
				path: ["dropoff_time"],
			});
		}
	});
