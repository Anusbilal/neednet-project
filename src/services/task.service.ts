import {
	addDoc,
	collection,
	doc,
	DocumentReference,
	getDocs,
	limit,
	onSnapshot,
	orderBy,
	query,
	QueryConstraint,
	QueryDocumentSnapshot,
	setDoc,
	startAfter,
	Timestamp,
	where,
	type DocumentData,
} from "firebase/firestore";
import { PAGE_SIZE } from "~/constant/dummy.constant";
import { auth, db } from "~/firebase";
import type { TCustomer } from "~/types/customer.types";
import type { TTask } from "~/types/tasks.types";
import { uploadImageFile } from "./upload-image-service";

export const addOrUpdateTask = async (data: Partial<TTask>) => {
	const uid = auth?.currentUser?.uid;

	if (!uid) {
		throw new Error("User not logged in");
	}

	const timestamp = Timestamp.now().toDate().toISOString();

	const customerPayload: Partial<TCustomer> = {
		name: data.customer_name,
		phone: data.customer_phone,
		email: data.customer_email ?? "",
		address: data.customer_address,
		location: data.customer_locations,
		apt_suite_building: data.customer_apt_suite_building,
		city: data.customer_city,
	};

	let taskRef: DocumentReference<DocumentData, DocumentData>;

	if (data?.customer_id) {
		await setDoc(
			doc(db, "customers", data.customer_id),
			{
				...customerPayload,
				updated_at: timestamp,
			},
			{ merge: true },
		);
	} else {
		await addDoc(collection(db, "customers"), {
			...customerPayload,
			created_at: timestamp,
			updated_at: timestamp,
		});
	}

	if (data?.id) {
		const ref = doc(db, "tasks", data.id);

		await setDoc(
			ref,
			{
				...data,
				created_at: data?.status === "expired" ? timestamp : data?.created_at,
				status: data?.status === "expired" ? "pending" : data?.status,
				updated_at: timestamp,
			},
			{ merge: true },
		);
		taskRef = ref;
	} else {
		taskRef = await addDoc(collection(db, "tasks"), {
			...data,
			restaurant_id: uid,
			created_at: timestamp,
			updated_at: timestamp,
		});
	}

	return taskRef.id;
};

export const getTasks = async ({
	pageParam,
	status,
	fetchHistory = false,
	assigned_to,
	restaurant_id,
}: {
	pageParam?: QueryDocumentSnapshot<DocumentData>;
	status?: string;
	fetchHistory?: boolean;
	assigned_to?: string;
	restaurant_id?: string;
}) => {
	const tasksRef = collection(db, "tasks");

	const constraints: QueryConstraint[] = [orderBy("created_at", "desc")];

	if (fetchHistory) {
		const yesterday = new Date();
		yesterday.setDate(yesterday.getDate() - 1);

		constraints.unshift(where("created_at", "<", yesterday.toISOString()));
	}

	if (restaurant_id) {
		constraints.unshift(where("restaurant_id", "==", restaurant_id));
	}

	if (status) {
		constraints.unshift(where("status", "==", status));
	}

	if (assigned_to) {
		constraints.unshift(where("assigned_to", "==", assigned_to));
	}

	if (pageParam) {
		constraints.push(startAfter(pageParam));
	}

	constraints.push(limit(PAGE_SIZE));

	const q = query(tasksRef, ...constraints);

	const snapshot = await getDocs(q);

	const tasks: TTask[] = snapshot.docs.map(
		(doc) =>
			({
				id: doc.id,
				...doc.data(),
			} as TTask),
	);

	const lastDoc =
		snapshot.docs.length > 0
			? snapshot.docs[snapshot.docs.length - 1]
			: undefined;

	return {
		tasks,
		lastDoc,
		isLastPage: snapshot.docs.length < PAGE_SIZE,
	};
};

export const getRealTimeTasks = ({
	onUpdate,
	pageParam,
	restaurant_id,
	statusFilter,
}: {
	statusFilter?: string;
	pageParam?: QueryDocumentSnapshot<DocumentData>;
	restaurant_id?: string;
	onUpdate?: (tasks: TTask[]) => void;
}) => {
	const tasksRef = collection(db, "tasks");

	const startOfToday = new Date();
	startOfToday.setHours(0, 0, 0, 0);

	const constraints: QueryConstraint[] = [
		where("created_at", ">=", startOfToday.toISOString()),
		orderBy("created_at", "desc"),
	];

	if (statusFilter) {
		constraints.unshift(where("status", "==", statusFilter));
	}
	if (restaurant_id) {
		constraints.unshift(where("restaurant_id", "==", restaurant_id));
	}

	if (pageParam) {
		constraints.push(startAfter(pageParam));
	}

	constraints.push(limit(PAGE_SIZE));

	const q = query(tasksRef, ...constraints);

	return new Promise<{
		tasks: TTask[];
		lastDoc?: QueryDocumentSnapshot<DocumentData>;
		unsubscribe: () => void;
		isLastPage: boolean;
	}>((resolve) => {
		const unsubscribe = onSnapshot(q, (snapshot) => {
			const changes = snapshot.docChanges();

			const updatedTasks: TTask[] = [];

			changes.forEach((change) => {
				const docData = {
					id: change.doc.id,
					...change.doc.data(),
				} as TTask;

				if (change.type === "modified") {
					updatedTasks.push(docData);
				}
			});

			const docs = snapshot.docs.map(
				(doc) =>
					({
						id: doc.id,
						...doc.data(),
					} as TTask),
			);

			if (updatedTasks.length > 0) {
				onUpdate?.(updatedTasks);
			} else {
				onUpdate?.(docs);
			}

			const lastDoc =
				snapshot.docs.length > 0
					? snapshot.docs[snapshot.docs.length - 1]
					: undefined;

			resolve({
				tasks: docs,
				lastDoc,
				isLastPage: snapshot.docs.length < PAGE_SIZE,
				unsubscribe,
			});
		});
	});
};

export const updateTask = async (data: Partial<TTask>) => {
	const timestamp = Timestamp.now().toDate().toISOString();

	if (!data?.id) {
		throw new Error("Task id is required");
	}

	let url;
	if (data?.delivery_proof_url) {
		url = await uploadImageFile(
			data.delivery_proof_url,
			`delivery-proofs/${data?.id}/image`,
		);
	}

	await setDoc(
		doc(db, "tasks", data.id!),
		{
			...data,
			delivery_proof_url: url || null,
			updated_at: timestamp,
		},
		{ merge: true },
	);

	return data.id;
};
