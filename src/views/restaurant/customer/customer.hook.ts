import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { CUSTOMER_DATA } from "~/constant/dummy.constant";

const useRestaurantCustomer = () => {
	const [search, setSearch] = useState("");
	const navigate = useNavigate();

	const filteredCustomers = useMemo(() => {
		if (!search.trim()) return [];

		const normalizedSearch = search.toLowerCase().replace(/[^0-9a-z@.]/g, "");

		return CUSTOMER_DATA.filter((customer) => {
			const phone = customer.customer_phone?.replace(/[^0-9]/g, "") || "";
			const email = customer.customer_email?.toLowerCase() || "";

			const searchDigits = normalizedSearch.replace(/[^0-9]/g, "");

			return phone.includes(searchDigits) || email.includes(normalizedSearch);
		});
	}, [search]);

	return {
		setSearch,
		search,
		filteredCustomers,
		navigate,
	};
};
export default useRestaurantCustomer;
