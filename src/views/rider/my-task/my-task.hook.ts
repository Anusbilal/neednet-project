import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { RESTAURANT_HOME_DATA } from "~/constant/dummy.constant";

export const filterMap: Record<string, string> = {
	All: "all",
	Assigned: "assigned",
	Completed: "completed",
	"Picked-up": "pickup",
};
export const FilterStatus: Record<string, string> = {
	All: "all",
	assigned: "Completed",
	completed: "Mark Delivered",
	pickup: "Mark Picked up",
	expired: "Expired",
	accepting: "Accepting",
};

const useMyTask = () => {
	const [selectedFilter, setSelectedFilter] = useState("All");
	const navigate = useNavigate();
	const filteredData = useMemo(() => {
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
export default useMyTask;
