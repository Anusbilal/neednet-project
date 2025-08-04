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

export function generateTaskId(): string {
	const randomLetter = () =>
		String.fromCharCode(65 + Math.floor(Math.random() * 26));
	const randomDigits = (length: number) =>
		Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");
	const randomLetters = (length: number) =>
		Array.from({ length }, () => randomLetter()).join("");

	const part1 = randomLetter() + randomDigits(4);
	const part2 =
		randomDigits(1) + randomLetters(2) + randomLetter() + randomDigits(3);

	return `${part1}-${part2}`;
}
