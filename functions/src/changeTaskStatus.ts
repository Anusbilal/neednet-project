import { onSchedule } from "firebase-functions/v2/scheduler";
import { db } from ".";

export const changeTaskStatus = onSchedule("every 1 minutes", async () => {
	const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();

	const snapshot = await db
		.collection("tasks")
		.where("created_at", ">=", fiveMinutesAgo)
		.orderBy("created_at", "desc")
		.where("status", "==", "pending")
		.get();

	if (snapshot.empty) {
		return;
	}

	const batch = db.batch();
	snapshot.docs.forEach((doc) => {
		batch.update(doc.ref, { status: "expired" });
	});

	await batch.commit();
});
