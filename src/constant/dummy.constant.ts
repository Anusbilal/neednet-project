import {
	LoginIllustrationIcon,
	RestaurantIllustrationIcon,
	RiderIllustrationIcon,
} from "~/assets/svg";

export const LANDING_PAGE_DATA = [
	{
		title: "Become a Rider",
		description:
			"As a delivery driver, make money and work on your schedule. Sign up in minutes.",
		call_to_action: {
			text: "Start Earning",
			link: "/register-rider",
		},
		image: RiderIllustrationIcon,
	},
	{
		title: "Register Your Restaurant",
		description:
			"Attract new customers and grow sales, starting with 0% commissions for up to 30 days.",
		call_to_action: {
			text: "Start Scaling",
			link: "/register-restaurant",
		},
		image: RestaurantIllustrationIcon,
	},
	{
		title: "Login to Your Account",
		description:
			"Login to your existing account and start earning and growing yourselves.",
		call_to_action: {
			text: "Login",
			link: "/login",
		},
		image: LoginIllustrationIcon,
	},
];
