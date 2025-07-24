import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export const previewImage = (files: File) => {
	if (typeof files === "string") return files;

	const file = files;

	return URL?.createObjectURL(file);
};
