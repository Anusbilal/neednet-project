import { useInfiniteQuery } from "@tanstack/react-query";
import type { DocumentData, QueryDocumentSnapshot } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router";
import { useDebounce } from "~/hooks";
import { searchCustomers } from "~/services/customer.service";

const useRestaurantCustomer = () => {
	const [search, setSearch] = useState("");
	const debouceSearch = useDebounce(search);
	const navigate = useNavigate();

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
		useInfiniteQuery({
			queryKey: ["restaurant-customers", debouceSearch],
			queryFn: ({
				pageParam,
			}: {
				pageParam?: QueryDocumentSnapshot<DocumentData>;
			}) => searchCustomers({ pageParam, input: debouceSearch }),
			getNextPageParam: (lastPage) =>
				lastPage.isLastPage ? undefined : lastPage.lastDoc,
			initialPageParam: undefined,
			enabled: !!debouceSearch,
		});

	const isLoadingCustomers = isFetchingNextPage || isLoading;

	return {
		setSearch,
		search,
		filteredCustomers: data?.pages.flatMap((page) => page.customers),
		navigate,
		isLoadingCustomers,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	};
};
export default useRestaurantCustomer;
