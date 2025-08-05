export type TRestaurant = {
	_id: string;
	name: string;
	address: string;
	location: {
		lat: number;
		lng: number;
	};
	email: string;
	contact_person: string;
	password: string;
	confirm_password: string;
};
