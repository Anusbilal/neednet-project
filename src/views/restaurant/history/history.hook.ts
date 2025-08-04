import { useInfiniteQuery } from "@tanstack/react-query";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router";
import { auth } from "~/firebase";
import { useLoading } from "~/hooks";
import { getTasks } from "~/services/task.service";

const useRestaurantHistory = () => {
	const [selectedFilter, setSelectedFilter] = useState("all");
	const { startPageLoading, stopPageLoading } = useLoading();
	const navigate = useNavigate();

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
		useInfiniteQuery({
			queryKey: ["restaurant-history/tasks", selectedFilter],
			queryFn: ({
				pageParam,
			}: {
				pageParam?: QueryDocumentSnapshot<DocumentData>;
			}) =>
				getTasks({
					pageParam,
					status: selectedFilter !== "all" ? selectedFilter : undefined,
					fetchHistory: true,
					restaurant_id: auth.currentUser?.uid,
				}),
			getNextPageParam: (lastPage) =>
				lastPage.isLastPage ? undefined : lastPage.lastDoc,
			initialPageParam: undefined,
		});

	if (isLoading) {
		startPageLoading();
	} else {
		stopPageLoading();
	}

	return {
		selectedFilter,
		setSelectedFilter,
		filteredData: data?.pages.flatMap((page) => page.tasks),
		navigate,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	};
};
export default useRestaurantHistory;
