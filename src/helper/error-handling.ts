import Zod, { ZodObject } from "zod";
import type { TFieldErrors } from "~/types/error.types";

export const validateWithZod = (schema: ZodObject, data: unknown) => {
	try {
		if (!schema) return;
		const validatedData = schema.parse(data);
		return validatedData;
	} catch (error) {
		if (error instanceof Zod.ZodError) {
			const formattedErrors: TFieldErrors = {};
			error.issues.forEach((issue) => {
				const path = issue.path.join(".") as string;
				const message = issue.message;
				formattedErrors[path] = message;
			});
			throw formattedErrors;
		}
		throw error;
	}
};
