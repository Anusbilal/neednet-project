import {
	HistoryIcon,
	HomeIcon,
	LoginIllustrationIcon,
	RestaurantIllustrationIcon,
	RiderIllustrationIcon,
	UserIcon,
} from "~/assets/svg";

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
	{ label: "Hand it over", value: "hand_it_over" },
	{ label: "Leave at the door", value: "leave_at_the_door" },
	{ label: "Meet him at the lobby", value: "meet_him_at_the_lobby" },
	{
		label: "Leave at the building reception",
		value: "leave_at_the_building_reception",
	},
];

export const RIDER_PAYMENT_METHODS = [
	{ label: "Venmo", value: "venmo" },
	{ label: "Cash App", value: "cash_app" },
	{ label: "Zelle", value: "zelle" },
	{ label: "Cash", value: "cash" },
];

export const HOME_FILTER_STATUS = ["All", "Assigned", "Picked-up", "Completed"];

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

export const RESTAURANT_HOME_DATA = [
	{
		customer: {
			name: "John D.",
			id: "#H9023-3ABH902",
			tracking_id: "11-13255-84255",
		},
		delivery: {
			items: "5 Items",
			price: "5 USD",
			pickup_time: "12/7, 6:30 PM",
			dropoff_time: "12/7, 7:30 PM",
		},
		expiry: {
			location: "New York",
			time_ago: "2 mins ago",
			status: "assigned",
			time_remaining: "5m 49s",
		},
	},
	{
		customer: {
			name: "Jane S.",
			id: "#P1234-5XYZ678",
			tracking_id: "22-98765-43210",
		},
		delivery: {
			items: "2 Items",
			price: "12 USD",
			pickup_time: "1/15, 10:00 AM",
			dropoff_time: "1/15, 10:45 AM",
		},
		expiry: {
			location: "Los Angeles",
			time_ago: "1 hour ago",

			status: "expired",
		},
	},
	{
		customer: {
			name: "Robert L.",
			id: "#Q5678-9UVW012",
			tracking_id: "33-11223-44556",
		},
		delivery: {
			items: "10 Items",
			price: "20 USD",
			pickup_time: "3/20, 2:00 PM",
			dropoff_time: "3/20, 3:30 PM",
		},
		expiry: {
			location: "Chicago",
			time_ago: "30 mins ago",

			status: "assigned",
		},
	},
	{
		customer: {
			name: "Emily R.",
			id: "#B9012-3CDE456",
			tracking_id: "44-77889-00112",
		},
		delivery: {
			items: "1 Item",
			price: "8 USD",
			pickup_time: "4/5, 9:00 AM",
			dropoff_time: "4/5, 9:20 AM",
		},
		expiry: {
			location: "Houston",
			time_ago: "5 days ago",

			status: "completed",
		},
	},
	{
		customer: {
			name: "Michael T.",
			id: "#F3456-7GHI890",
			tracking_id: "55-22334-55667",
		},
		delivery: {
			items: "3 Items",
			price: "15 USD",
			pickup_time: "5/10, 4:00 PM",
			dropoff_time: "5/10, 4:50 PM",
		},
		expiry: {
			location: "Miami",
			time_ago: "10 mins ago",

			status: "pickup",
		},
	},
	{
		customer: {
			name: "Sarah P.",
			id: "#K7890-1LMN234",
			tracking_id: "66-00112-22334",
		},
		delivery: {
			items: "7 Items",
			price: "25 USD",
			pickup_time: "6/1, 11:00 AM",
			dropoff_time: "6/1, 12:15 PM",
		},
		expiry: {
			location: "Seattle",
			time_ago: "15 mins ago",

			status: "assigned",
		},
	},
	{
		customer: {
			name: "David W.",
			id: "#O5678-9PQR012",
			tracking_id: "77-33445-55667",
		},
		delivery: {
			items: "4 Items",
			price: "18 USD",
			pickup_time: "7/8, 1:00 PM",
			dropoff_time: "7/8, 1:55 PM",
		},
		expiry: {
			location: "Denver",
			time_ago: "2 hours ago",

			status: "expired",
		},
	},
	{
		customer: {
			name: "Olivia M.",
			id: "#S1234-5TUV678",
			tracking_id: "88-66778-88990",
		},
		delivery: {
			items: "6 Items",
			price: "30 USD",
			pickup_time: "8/12, 5:00 PM",
			dropoff_time: "8/12, 6:30 PM",
		},
		expiry: {
			location: "Boston",
			time_ago: "45 mins ago",

			status: "assigned",
		},
	},
	{
		customer: {
			name: "James C.",
			id: "#W9012-3XYZ456",
			tracking_id: "99-11223-33445",
		},
		delivery: {
			items: "2 Items",
			price: "9 USD",
			pickup_time: "9/3, 7:00 AM",
			dropoff_time: "9/3, 7:30 AM",
		},
		expiry: {
			location: "Phoenix",
			time_ago: "1 day ago",

			status: "completed",
		},
	},
	{
		customer: {
			name: "Sophia G.",
			id: "#A2345-6BCD789",
			tracking_id: "10-44556-66778",
		},
		delivery: {
			items: "8 Items",
			price: "35 USD",
			pickup_time: "10/25, 1:30 PM",
			dropoff_time: "10/25, 2:45 PM",
		},
		expiry: {
			location: "San Francisco",
			time_ago: "3 mins ago",

			status: "pickup",
		},
	},
	{
		customer: {
			name: "Liam H.",
			id: "#E6789-0FGH123",
			tracking_id: "11-77889-99001",
		},
		delivery: {
			items: "1 Item",
			price: "7 USD",
			pickup_time: "11/18, 10:30 AM",
			dropoff_time: "11/18, 10:50 AM",
		},
		expiry: {
			location: "Dallas",
			time_ago: "20 mins ago",

			status: "assigned",
		},
	},
	{
		customer: {
			name: "Ava B.",
			id: "#I0123-4JKL567",
			tracking_id: "12-00112-22334",
		},
		delivery: {
			items: "5 Items",
			price: "22 USD",
			pickup_time: "12/1, 3:00 PM",
			dropoff_time: "12/1, 4:00 PM",
		},
		expiry: {
			location: "Atlanta",
			time_ago: "6 hours ago",

			status: "expired",
		},
	},
	{
		customer: {
			name: "Noah F.",
			id: "#M4567-8NOP901",
			tracking_id: "13-33445-55667",
		},
		delivery: {
			items: "3 Items",
			price: "14 USD",
			pickup_time: "1/22, 9:45 AM",
			dropoff_time: "1/22, 10:15 AM",
		},
		expiry: {
			location: "Philadelphia",
			time_ago: "1 hour ago",

			status: "assigned",
		},
	},
	{
		customer: {
			name: "Isabella V.",
			id: "#Q8901-2RST345",
			tracking_id: "14-66778-88990",
		},
		delivery: {
			items: "9 Items",
			price: "40 USD",
			pickup_time: "2/14, 6:00 PM",
			dropoff_time: "2/14, 7:15 PM",
		},
		expiry: {
			location: "Washington D.C.",
			time_ago: "3 days ago",

			status: "completed",
		},
	},
	{
		customer: {
			name: "William K.",
			id: "#U2345-6VWX789",
			tracking_id: "15-99001-11223",
		},
		delivery: {
			items: "4 Items",
			price: "19 USD",
			pickup_time: "3/7, 12:00 PM",
			dropoff_time: "3/7, 12:40 PM",
		},
		expiry: {
			location: "Las Vegas",
			time_ago: "5 mins ago",

			status: "pickup",
		},
	},
];

export const CUSTOMER_DATA = [
	{
		task_id: "H9023-3ABH902",
		expiry_status: "Expiring in 5 minutes",
		customer_name: "John Doe",
		customer_phone: "857 - 613 - 9402",
		customer_email: "johndoe@ineednet.com",
		customer_address: "106 Arsenal Yards Blvd. Watertown, MA 02472",
		customer_apartment_suite_building: "Block J, Floor 1, Apartment 24-1JJ",
		items_package: 5,
		price: 5,
		tip_optional: "",
		instruction: "Call the customer before reaching him.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the door",
	},
	{
		task_id: "K1234-5CDE678",
		expiry_status: "Expired",
		customer_name: "Jane Smith",
		customer_phone: "415 - 555 - 1234",
		customer_email: "jane.smith@example.com",
		customer_address: "123 Main St. San Francisco, CA 94103",
		customer_apartment_suite_building: "Apt 3B",
		items_package: 2,
		price: 12.5,
		tip_optional: "2.00",
		instruction: "Ring doorbell twice.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Hand it over",
	},
	{
		task_id: "M9876-5ZYX432",
		expiry_status: "Expiring in 30 minutes",
		customer_name: "Robert Johnson",
		customer_phone: "212 - 777 - 8899",
		customer_email: "robert.j@mail.com",
		customer_address: "456 Broadway New York, NY 10012",
		customer_apartment_suite_building: "Suite 100",
		items_package: 1,
		price: 8.75,
		tip_optional: "",
		instruction: "Leave at front desk.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the building reception",
	},
	{
		task_id: "P5678-9ABC012",
		expiry_status: "Completed",
		customer_name: "Emily White",
		customer_phone: "305 - 111 - 2233",
		customer_email: "emily.w@domain.net",
		customer_address: "789 Ocean Drive Miami, FL 33139",
		customer_apartment_suite_building: "Penthouse",
		items_package: 7,
		price: 25.0,
		tip_optional: "5.00",
		instruction: "Call upon arrival.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Meet him at the lobby",
	},
	{
		task_id: "R0123-4DEF567",
		expiry_status: "Expiring in 1 hour",
		customer_name: "Michael Brown",
		customer_phone: "713 - 999 - 0000",
		customer_email: "michael.b@provider.org",
		customer_address: "100 Galleria Blvd. Houston, TX 77056",
		customer_apartment_suite_building: "Floor 20, Apt 2001",
		items_package: 3,
		price: 18.0,
		tip_optional: "",
		instruction: "No specific instructions.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the door",
	},
	{
		task_id: "T4567-8GHI901",
		expiry_status: "Expiring in 15 minutes",
		customer_name: "Jessica Davis",
		customer_phone: "617 - 888 - 7777",
		customer_email: "jessica.d@email.com",
		customer_address: "200 Commonwealth Ave. Boston, MA 02116",
		customer_apartment_suite_building: "Unit 5A",
		items_package: 4,
		price: 10.0,
		tip_optional: "1.50",
		instruction: "Leave with doorman.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the building reception",
	},
	{
		task_id: "U8901-2JKL345",
		expiry_status: "Expired",
		customer_name: "Daniel Wilson",
		customer_phone: "312 - 444 - 5555",
		customer_email: "daniel.w@example.org",
		customer_address: "300 Lake Shore Dr. Chicago, IL 60611",
		customer_apartment_suite_building: "Apt 12C",
		items_package: 6,
		price: 30.0,
		tip_optional: "3.00",
		instruction: "Deliver to side entrance.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the door",
	},
	{
		task_id: "V2345-6MNO789",
		expiry_status: "Expiring in 45 minutes",
		customer_name: "Ashley Taylor",
		customer_phone: "206 - 333 - 1122",
		customer_email: "ashley.t@mail.net",
		customer_address: "500 Pine St. Seattle, WA 98101",
		customer_apartment_suite_building: "Suite 200",
		items_package: 2,
		price: 14.25,
		tip_optional: "",
		instruction: "Knock loudly.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Hand it over",
	},
	{
		task_id: "X6789-0PQR123",
		expiry_status: "Completed",
		customer_name: "Chris Miller",
		customer_phone: "404 - 666 - 9988",
		customer_email: "chris.m@provider.com",
		customer_address: "900 Peachtree St. Atlanta, GA 30309",
		customer_apartment_suite_building: "Apt 7D",
		items_package: 8,
		price: 32.0,
		tip_optional: "4.00",
		instruction: "Leave with security.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Meet him at the lobby",
	},
	{
		task_id: "Y0123-4STU567",
		expiry_status: "Expiring in 10 minutes",
		customer_name: "Laura Green",
		customer_phone: "702 - 123 - 4567",
		customer_email: "laura.g@example.info",
		customer_address: "3000 S Las Vegas Blvd. Las Vegas, NV 89109",
		customer_apartment_suite_building: "Room 1505",
		items_package: 1,
		price: 6.5,
		tip_optional: "",
		instruction: "Deliver to hotel room.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Hand it over",
	},
	{
		task_id: "Z4567-8VWX901",
		expiry_status: "Expired",
		customer_name: "Kevin King",
		customer_phone: "512 - 789 - 0123",
		customer_email: "kevin.k@email.net",
		customer_address: "600 Congress Ave. Austin, TX 78701",
		customer_apartment_suite_building: "Office 4B",
		items_package: 3,
		price: 16.0,
		tip_optional: "1.00",
		instruction: "Call office phone if needed.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the building reception",
	},
	{
		task_id: "A8901-2YZA345",
		expiry_status: "Expiring in 25 minutes",
		customer_name: "Sophie Hall",
		customer_phone: "602 - 555 - 9988",
		customer_email: "sophie.h@domain.com",
		customer_address: "1000 N Central Ave. Phoenix, AZ 85004",
		customer_apartment_suite_building: "Apt 22F",
		items_package: 5,
		price: 20.0,
		tip_optional: "",
		instruction: "Leave discreetly.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the door",
	},
	{
		task_id: "B2345-6BCD789",
		expiry_status: "Completed",
		customer_name: "Ben Wright",
		customer_phone: "972 - 333 - 2211",
		customer_email: "ben.w@provider.org",
		customer_address: "2000 Main St. Dallas, TX 75201",
		customer_apartment_suite_building: "Suite 500",
		items_package: 10,
		price: 45.0,
		tip_optional: "7.00",
		instruction: "Large order, needs dolly.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Meet him at the lobby",
	},
	{
		task_id: "C6789-0EFG123",
		expiry_status: "Expiring in 50 minutes",
		customer_name: "Chloe Adams",
		customer_phone: "703 - 222 - 3344",
		customer_email: "chloe.a@email.info",
		customer_address: "1500 Wilson Blvd. Arlington, VA 22209",
		customer_apartment_suite_building: "Unit 10B",
		items_package: 4,
		price: 17.5,
		tip_optional: "",
		instruction: "Beware of dog.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Hand it over",
	},
	{
		task_id: "D0123-4HIJ567",
		expiry_status: "Expired",
		customer_name: "Leo Martinez",
		customer_phone: "650 - 111 - 2233",
		customer_email: "leo.m@example.com",
		customer_address: "1 Infinite Loop Cupertino, CA 95014",
		customer_apartment_suite_building: "Building 1, Floor 3",
		items_package: 2,
		price: 11.0,
		tip_optional: "0.50",
		instruction: "Deliver to front desk of building.",
		pickup_time: new Date(),
		drop_off_time: new Date(),
		delivery_preference: "Leave at the building reception",
	},
];
