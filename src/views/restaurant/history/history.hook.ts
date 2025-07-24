import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { RESTAURANT_HOME_DATA } from "~/constant/dummy.constant";

const useRestaurantHistory = () => {
	const [selectedFilter, setSelectedFilter] = useState("All");
	const navigate = useNavigate();
	const filteredData = useMemo(() => {
		const filterMap: Record<string, string> = {
			All: "all",
			Assigned: "assigned",
			Completed: "completed",
			"Picked-up": "pickup",
		};

		const normalizedFilter = filterMap[selectedFilter] || "all";

		let result = RESTAURANT_HOME_DATA;

		if (normalizedFilter !== "all") {
			result = result.filter((item) => item.expiry.status === normalizedFilter);
		}

		return result;
	}, [selectedFilter]);

	return {
		selectedFilter,
		setSelectedFilter,
		filteredData,
		navigate,
	};
};
export default useRestaurantHistory;
