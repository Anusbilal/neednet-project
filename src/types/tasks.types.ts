export type TTask = {
	task_id: string;
	customer_name: string;
	customer_phone: string;
	customer_email: string;
	customer_address: string;
	customer_locations: {
		lat: number;
		lng: number;
	};
	customer_apt_suite_building: string;
	items_count: number;
	price: number;
	tip: number;
	instruction: string;
	pickup_time: Date;
	dropoff_time: Date;
	delivered_to: string;
	restaurant_id: string;
	status: string;
	delivery_proof_url: string;
	created_at: Date;
	updated_at: Date;
};
