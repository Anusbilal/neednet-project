import {
	FooterText,
	RiderTaskCard,
	Layout,
	HomeTabs,
	FilterButtons,
} from "~/components";
import useMyTask from "./my-task.hook";
import { HOME_FILTER_STATUS, RIDER_HOME_TABS } from "~/constant/dummy.constant";

const MyTask = () => {
	const { selectedFilter, setSelectedFilter, filteredData, navigate } =
		useMyTask();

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
						<RiderTaskCard
							{...item}
							key={index}
							onClick={() =>
								navigate("/rider/task-details", {
									state: { status: item?.expiry?.status },
								})
							}
							isMyTask
						/>
					);
				})}
			</div>

			<FooterText className='block md:hidden mb-[6px] mt-4' />

			<HomeTabs data={RIDER_HOME_TABS} />

			<FooterText className='hidden md:block mb-[30px]' />
		</Layout>
	);
};

export default MyTask;
