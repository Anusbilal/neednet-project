import { z } from "zod";
import { ERROR_MESSAGES } from "~/constant/alertMessages";

export const createTaskSchema = z.object({
	task_id: z.string().min(1, ERROR_MESSAGES.taskIdRequired),
	customer_name: z.string().min(1, ERROR_MESSAGES.customerNameRequired),
	customer_phone: z
		.string({ error: ERROR_MESSAGES.customerPhoneRequired })
		.min(11, ERROR_MESSAGES.phoneLeast),
	customer_email: z.email(ERROR_MESSAGES.email),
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
	// delivery_proof_url: z.string().optional(),
	// assigned_to: z.string().optional(),
});
