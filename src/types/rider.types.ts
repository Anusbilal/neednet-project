export type TRider = {
	_id: string;
	name: string;
	email: string;
	phone: string;
	vehicle_number: string;
	vehicle_type: string;
	address: string;
	location: {
		lat: number;
		lng: number;
		place_id: string;
	};
	payment_method: string;
	payment_handle: string;
	password: string;
	confirm_password: string;
};
