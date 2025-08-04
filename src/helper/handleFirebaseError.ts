import { FirebaseError } from "firebase/app";
import { toast } from "react-hot-toast";

export const handleFirebaseError = (error: unknown): void => {
	const err = error as FirebaseError;

	if (err.code && err.name === "FirebaseError") {
		const message = firebaseErrorMap[err.code] || err.message;
		toast.error(message);
		console.log(`[Firebase Error] ${err.code}: ${err.message}`);
	} else if (err instanceof Error) {
		toast.error(err.message || "An unexpected error occurred.");
		console.log("[Custom Error]", err.message);
	} else {
		toast.error("An unexpected error occurred.");
		console.log("[Unknown Error]", error);
	}
};

const firebaseErrorMap: Record<string, string> = {
	// Auth Errors
	"auth/email-already-in-use": "This email is already registered.",
	"auth/invalid-email": "The email address is invalid.",
	"auth/user-not-found": "No account found with this email.",
	"auth/wrong-password": "Incorrect password.",
	"auth/weak-password": "Password is too weak.",
	"auth/network-request-failed": "Network error. Please check your connection.",
	"auth/too-many-requests": "Too many attempts. Try again later.",
	"auth/popup-closed-by-user": "Sign-in popup closed before completing.",
	"auth/popup-blocked": "Popup blocked by browser.",
	"auth/operation-not-allowed": "This sign-in method is not enabled.",
	"auth/invalid-credential": "Credential is invalid.",
	"auth/invalid-action-code": "Invalid or expired reset link.",
	"auth/requires-recent-login": "Please sign in again to proceed.",

	// Firestore Errors
	"permission-denied": "You don't have permission to do that.",
	unavailable: "Service temporarily unavailable. Try again later.",
	cancelled: "Request was cancelled.",
	"not-found": "Requested data not found.",
	"already-exists": "This item already exists.",
	"resource-exhausted": "Quota exceeded. Try again later.",
};
