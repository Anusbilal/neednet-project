import { FooterText, RiderTaskCard, Layout, HomeTabs } from "~/components";
import useRiderHome from "./home.hook";
import { RIDER_HOME_TABS } from "~/constant/dummy.constant";
import { ScaleLoader } from "react-spinners";
import { COLORS } from "~/constant/color";
import { auth } from "~/firebase";

const Home = () => {
	const {
		filteredData,
		fetchNextPage,
		hasNextPage,
		isFetchingNextPage,
		updateStatusMutation,
	} = useRiderHome();

	return (
		<Layout isFooter={false}>
			<div className='flex flex-col gap-6 mt-6 w-full justify-center items-center'>
				<div
					className='flex-1 flex flex-col gap-3 md:gap-6 w-full max-w-[776px] md:max-h-[778px] overflow-y-auto  px-3 '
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
					{filteredData && filteredData?.length > 0
						? filteredData?.map((item, index) => {
								return (
									<RiderTaskCard
										{...item}
										key={index}
										onClickStatusButton={() =>
											updateStatusMutation.mutate({
												id: item.id,
												status: "assigned",
												assigned_to: auth.currentUser?.uid,
											})
										}
									/>
								);
						  })
						: !isFetchingNextPage && (
								<div className='text-center text-base text-text-300 items-center flex-1 flex justify-center '>
									No data found
								</div>
						  )}

					{isFetchingNextPage && (
						<ScaleLoader color={COLORS.primary400} className='self-center' />
					)}
				</div>

				<FooterText className='block md:hidden mb-[5px] mt-4' />

				<HomeTabs data={RIDER_HOME_TABS} containerClassName='md:hidden' />
			</div>

			<div className='hidden md:flex flex-col gap-6 sticky bottom-0 bg-background-100 w-full pt-6 pb-[30px] '>
				<HomeTabs data={RIDER_HOME_TABS} />

				<FooterText className='hidden md:block ' />
			</div>
		</Layout>
	);
};

export default Home;
