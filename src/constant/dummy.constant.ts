import {
	HistoryIcon,
	HomeIcon,
	LoginIllustrationIcon,
	RestaurantIllustrationIcon,
	RiderIllustrationIcon,
	UserIcon,
} from "~/assets/svg";

export const PAGE_SIZE = 20;

export const FILTER_MAPPING: Record<string, string> = {
	all: "All",
	assigned: "Assigned",
	completed: "Completed",
	pickup: "Picked-up",
	expired: "Expired",
	cancelled: "Cancelled",
};
export const RIDER_FILTER_MAPPING: Record<string, string> = {
	All: "all",
	assigned: "Mark Picked Up",
	completed: "Completed",
	pickup: "Mark Delivered",
	expired: "Expired",
	pending: "Accept",
};

export const RIDER_CURRENT_STATUS: Record<string, string> = {
	All: "all",
	assigned: "Accepted",
	completed: "Delivered",
	pickup: "Picked Up",
	expired: "Expired",
	pending: "Accept",
};

export const STATUS_MAPPING: Record<string, string> = {
	assigned: "pickup",
	pickup: "completed",
};

export const LANDING_PAGE_DATA = [
	{
		title: "Become a Rider",
		description:
			"As a delivery driver, make money and work on your schedule. Sign up in minutes.",
		call_to_action: {
			text: "Start Earning",
			link: "/rider/register",
		},
		image: RiderIllustrationIcon,
	},
	{
		title: "Register Your Restaurant",
		description:
			"Attract new customers and grow sales, starting with 0% commissions for up to 30 days.",
		call_to_action: {
			text: "Start Scaling",
			link: "/restaurant/register",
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

export const DELIVERY_OPTIONS = [
	{ label: "Hand it over" },
	{ label: "Leave at the door" },
	{ label: "Meet him at the lobby" },
	{
		label: "Leave at the building reception",
	},
];

export const RIDER_PAYMENT_METHODS = [
	{ label: "Venmo", value: "venmo" },
	{ label: "Cash App", value: "cash_app" },
	{ label: "Zelle", value: "zelle" },
	{ label: "Cash", value: "cash" },
];

export const HOME_FILTER_STATUS = ["all", "assigned", "pickup", "completed"];

export const RESTAURANT_HOME_TABS = [
	{ label: "Home", navigate: "/restaurant/home", icon: HomeIcon },
	{ label: "History", navigate: "/restaurant/history", icon: HistoryIcon },
	{ label: "Account", navigate: "/restaurant/account-details", icon: UserIcon },
];
export const RIDER_HOME_TABS = [
	{ label: "Home", navigate: "/rider/home", icon: HomeIcon },
	{ label: "My Tasks", navigate: "/rider/my-tasks", icon: HistoryIcon },
	{ label: "Account", navigate: "/rider/account-details", icon: UserIcon },
];
