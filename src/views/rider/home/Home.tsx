import { FooterText, RiderTaskCard, Layout, HomeTabs } from "~/components";
import useRiderHome from "./home.hook";
import {
	RESTAURANT_HOME_DATA,
	RIDER_HOME_TABS,
} from "~/constant/dummy.constant";

const Home = () => {
	const { navigate } = useRiderHome();

	return (
		<Layout isFooter={false}>
			<div className='flex flex-col gap-6 mt-6 w-full justify-center items-center'>
				<div className='flex-1 flex flex-col gap-3 md:gap-6 w-full max-w-[776px] md:max-h-[778px] overflow-y-auto  px-3 '>
					{RESTAURANT_HOME_DATA.map((item, index) => {
						return (
							<RiderTaskCard
								customer={item.customer}
								delivery={item.delivery}
								expiry={{
									...item.expiry,
									status: "accepting",
									time_remaining: "2h 30m",
								}}
								key={index}
								onClick={() =>
									navigate("/rider/task-details", {
										state: { status: "accepting" },
									})
								}
							/>
						);
					})}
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
