import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Locale, FormatDistanceToken, LocaleOptions } from "date-fns";
import { enUS } from "date-fns/locale";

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

export function generateTrackingId(): string {
	let trackingNumber: string;

	const generatedTrackingNumbers = new Set<string>();

	do {
		const part1 = Math.floor(10 + Math.random() * 90);
		const part2 = Math.floor(10000 + Math.random() * 90000);
		const part3 = Math.floor(10000 + Math.random() * 90000);

		trackingNumber = `${part1}-${part2}-${part3}`;
	} while (generatedTrackingNumbers.has(trackingNumber));

	generatedTrackingNumbers.add(trackingNumber);

	return `${trackingNumber}`;
}

export const getCityName = (
	addressComponents?: google.maps.places.AddressComponent[],
): string => {
	if (!addressComponents) return "";

	for (const component of addressComponents) {
		if (component.types.includes("locality")) {
			return component.longText ?? "";
		}
	}

	for (const fallbackType of [
		"administrative_area_level_2",
		"administrative_area_level_3",
		"administrative_area_level_1",
		"sublocality_level_1",
	]) {
		const fallbackComponent = addressComponents.find((component) =>
			component.types.includes(fallbackType),
		);

		if (fallbackComponent) return fallbackComponent.longText ?? "";
	}

	return "";
};

export const customLocale: Locale = {
	...enUS,
	formatDistance: (
		token: FormatDistanceToken,
		count: number,
		options?: LocaleOptions & { addSuffix?: boolean },
	): string => {
		const suffix = options?.addSuffix ? " ago" : "";

		const map: Record<FormatDistanceToken, string> = {
			lessThanXSeconds: `0 mins${suffix}`,
			xSeconds: `0 mins${suffix}`,
			halfAMinute: `0 mins${suffix}`,
			lessThanXMinutes: `0 mins${suffix}`,
			xMinutes: `${count} mins${suffix}`,
			aboutXHours: `${count} hrs${suffix}`,
			xHours: `${count} hrs${suffix}`,
			xDays: `${count} days${suffix}`,
			aboutXWeeks: `${count} wks${suffix}`,
			xWeeks: `${count} wks${suffix}`,
			aboutXMonths: `${count} mons${suffix}`,
			xMonths: `${count} mons${suffix}`,
			aboutXYears: `${count} yrs${suffix}`,
			xYears: `${count} yrs${suffix}`,
			overXYears: `${count}+ yrs${suffix}`,
			almostXYears: `${count} yrs${suffix}`,
		};

		return map[token] || "";
	},
};
