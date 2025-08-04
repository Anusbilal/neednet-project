import {
	collection,
	getDocs,
	limit,
	query,
	QueryDocumentSnapshot,
	startAfter,
	where,
	type DocumentData,
} from "firebase/firestore";
import { PAGE_SIZE } from "~/constant/dummy.constant";
import { db } from "~/firebase";
import type { TCustomer } from "~/types/customer.types";

export const searchCustomers = async ({
	pageParam,
	input,
}: {
	pageParam?: QueryDocumentSnapshot<DocumentData>;
	input: string;
}) => {
	const customersRef = collection(db, "customers");

	if (!input.trim()) {
		return {
			customers: [],
			lastDoc: undefined,
			isLastPage: true,
		};
	}

	const emailQuery = query(
		customersRef,
		where("email", ">=", input),
		where("email", "<", input + "\uf8ff"),
		limit(PAGE_SIZE),
		...(pageParam ? [startAfter(pageParam)] : []),
	);

	const phoneQuery = query(
		customersRef,
		where("phone", ">=", input),
		where("phone", "<", input + "\uf8ff"),
		limit(PAGE_SIZE),
		...(pageParam ? [startAfter(pageParam)] : []),
	);

	const [emailSnap, phoneSnap] = await Promise.all([
		getDocs(emailQuery),
		getDocs(phoneQuery),
	]);

	const allDocs = [...emailSnap.docs, ...phoneSnap.docs];
	const uniqueMap = new Map();
	allDocs.forEach((doc) => {
		uniqueMap.set(doc.id, { id: doc.id, ...doc.data() } as TCustomer);
	});

	const results: TCustomer[] = Array.from(uniqueMap.values()).slice(
		0,
		PAGE_SIZE,
	);

	const lastDoc = allDocs.length > 0 ? allDocs[allDocs.length - 1] : undefined;

	return {
		customers: results,
		lastDoc,
		isLastPage: results.length < PAGE_SIZE,
	};
};
