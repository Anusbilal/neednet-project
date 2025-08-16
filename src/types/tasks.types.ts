import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";

export type TTask = {
	id: string;
	task_id: string;
	customer_name: string;
	customer_phone: string;
	customer_email: string;
	customer_address: string;
	customer_city: string;
	customer_locations: {
		lat: number;
		lng: number;
		place_id: string;
	};
	customer_apt_suite_building: string;
	items_count: number;
	price: number;
	tip: number;
	instruction: string;
	pickup_time: Date | string;
	dropoff_time: Date | string;
	delivered_to: string;
	restaurant_id: string;
	status: string;
	delivery_proof_url: File;
	created_at: Date | string;
	updated_at: Date | string;
	assigned_to: string;
	customer_id: string;
	tracking_id: string;
};

export type TGetTask = {
	tasks: TTask[];
	lastDoc?: QueryDocumentSnapshot<DocumentData>;
	isLastPage: boolean;
};
