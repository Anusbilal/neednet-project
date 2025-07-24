export type TRestaurant = {
	email: string;
	password: string;
	restaurant_name: string;
	name: string;
	confrim_password: string;
	address: string;
};

export type TCustomer = {
	task_id: string;
	expiry_status: string;
	customer_name: string;
	customer_phone: string;
	customer_email: string;
	customer_address: string;
	customer_apartment_suite_building: string;
	items_package: number;
	price: number;
	tip_optional: string;
	instruction: string;
	pickup_time: Date | null;
	drop_off_time: Date | null;
	delivery_preference: string;
};
