export type TUser = {
	user_name: string;
	password: string;
};

export type TChangePassword = {
	password: string;
	new_password: string;
	confirm_password: string;
};

export type TSetPassword = {
	new_password: string;
	confirm_password: string;
};
