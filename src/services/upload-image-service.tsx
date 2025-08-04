import { storage } from "../firebase";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";

export const uploadImageFile = async (
	imageFile: File,
	saveDestination: string,
) => {
	try {
		if (!imageFile) return new Error("Image is not found");

		if (
			typeof imageFile === "string" &&
			(imageFile as string)?.includes("https://firebasestorage.googleapis.com/")
		) {
			return imageFile;
		}

		const fileExtension = imageFile.name.split(".");

		const storageRef = ref(storage, `${saveDestination}.${fileExtension[1]}`);

		const snapshot = await uploadBytes(storageRef, imageFile);

		const url = await getDownloadURL(snapshot.ref);

		return url;
	} catch (error) {
		console.log({ error });
		throw error;
	}
};
