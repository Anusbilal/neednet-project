import { ReceiptSearchIcon, WarningIcon } from "~/assets/svg";
import { CustomerCard, Layout, PrimaryButton, SearchInput } from "~/components";
import useRestaurantCustomer from "./customer.hook";
import { ScaleLoader } from "react-spinners";
import type { TTask } from "~/types/tasks.types";
import { COLORS } from "~/constant/color";

const RestaurantCustomer = () => {
	const {
		search,
		setSearch,
		filteredCustomers,
		navigate,
		isLoadingCustomers,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
	} = useRestaurantCustomer();

	return (
		<Layout className='gap-6'>
			<div
				className='flex-1 flex flex-col gap-5 w-full max-w-[1138px] px-3'
				onScroll={(e) => {
					const el = e.target as HTMLDivElement;
					if (
						el.scrollTop + el.clientHeight >= el.scrollHeight - 1 &&
						hasNextPage &&
						!isFetchingNextPage
					) {
						fetchNextPage();
					}
				}}
			>
				<SearchInput
					placeholder='Search customer by email or phone'
					name='search'
					value={search}
					onChange={(e) => setSearch(e.target.value)}
					onClickCross={() => navigate("/restaurant/home")}
				/>

				{filteredCustomers && filteredCustomers?.length > 0 && (
					<span className='text-sm text-center'>
						{filteredCustomers.length} results found for{" "}
						<span className='font-semibold'>“{search}”</span>
					</span>
				)}

				{isLoadingCustomers ? (
					<div className='flex items-center justify-center flex-1'>
						<ScaleLoader color={COLORS.primary400} />
					</div>
				) : (
					filteredCustomers &&
					filteredCustomers?.length > 0 && (
						<div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 '>
							{filteredCustomers.map((customer, index) => (
								<CustomerCard
									key={index}
									{...customer}
									onClick={() =>
										navigate("/restaurant/create-task", {
											state: {
												customer_name: customer.name,
												customer_phone: customer.phone,
												customer_email: customer.email ?? "",
												customer_address: customer.address,
												customer_id: customer.id,
												customer_locations: customer.location,
												customer_apt_suite_building:
													customer.apt_suite_building,
												customer_city: customer.city,
											} as TTask,
										})
									}
								/>
							))}
						</div>
					)
				)}

				{!isLoadingCustomers &&
					(!filteredCustomers || filteredCustomers?.length === 0) && (
						<div className='flex flex-1 flex-col justify-center items-center w-full'>
							{search ? <WarningIcon /> : <ReceiptSearchIcon />}

							{search ? (
								<span className='text-base text-text-300 mb-[50px] mt-3'>
									No results found for “
									<span className='font-semibold'>{search}</span>“
								</span>
							) : (
								<span className='text-base text-primary-300 mb-[50px] mt-3'>
									Search customer to create task
								</span>
							)}

							<PrimaryButton
								text='Create New Record'
								className='min-w-[200px] h-10'
								onClick={() => {
									const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(search);
									const isPhone = /^\d+$/.test(search);

									navigate("/restaurant/create-task", {
										state: {
											...(isEmail ? { customer_email: search } : {}),
											...(isPhone ? { customer_phone: search } : {}),
										} as TTask,
									});
								}}
							/>
						</div>
					)}
			</div>
		</Layout>
	);
};

export default RestaurantCustomer;
