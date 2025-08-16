export type TCustomer = {
	id: string;
	name: string;
	phone: string;
	email: string;
	address: string;
	location: {
		lat: number;
		lng: number;
		place_id: string;
	};
	apt_suite_building: string;
	created_at: Date | string;
	updated_at: Date | string;
	city: string;
};
