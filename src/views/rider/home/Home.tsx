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
			<div className='flex-1 flex flex-col gap-3 md:gap-6 w-full max-w-[776px] md:max-h-[778px] overflow-y-auto  px-3'>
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

			<FooterText className='block md:hidden mb-[6px] mt-4' />

			<HomeTabs data={RIDER_HOME_TABS} />

			<FooterText className='hidden md:block mb-[30px]' />
		</Layout>
	);
};

export default Home;
