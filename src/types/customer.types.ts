export type TCustomer = {
	name: string;
	phone: string;
	email: string;
	address: string;
	location: {
		lat: number;
		lng: number;
	};
	apt_suite_building: string;
	created_at: Date;
	updated_at: Date;
};
