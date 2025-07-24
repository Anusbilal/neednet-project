import {
	FilterButtons,
	FooterText,
	RestaurantTaskCard,
	Layout,
	HomeTabs,
} from "~/components";
import useRestaurantHistory from "./history.hook";
import {
	HOME_FILTER_STATUS,
	RESTAURANT_HOME_TABS,
} from "~/constant/dummy.constant";

const History = () => {
	const { selectedFilter, setSelectedFilter, filteredData, navigate } =
		useRestaurantHistory();

	return (
		<Layout isFooter={false}>
			<div className='flex items-center self-start md:self-auto gap-2 md:gap-5 flex-wrap px-3 '>
				<FilterButtons
					handleFilter={setSelectedFilter}
					selectedFilter={selectedFilter}
					data={HOME_FILTER_STATUS}
				/>
			</div>

			<div className='flex-1 flex flex-col gap-3 md:gap-6 w-full max-w-[776px] md:max-h-[778px] overflow-y-auto  px-3'>
				{filteredData.map((item, index) => {
					return (
						<RestaurantTaskCard
							{...item}
							key={index}
							onClick={() => navigate("/restaurant/update-tasK")}
						/>
					);
				})}
			</div>

			<FooterText className='block md:hidden mb-[6px]' />

			<HomeTabs
				data={RESTAURANT_HOME_TABS}
				onCreateTask={() => {
					navigate("/restaurant/customer");
				}}
			/>

			<FooterText className='hidden md:block mb-[30px]' />
		</Layout>
	);
};

export default History;
