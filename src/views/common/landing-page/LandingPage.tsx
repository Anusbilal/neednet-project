import { LogoIcon } from "~/assets/svg";
import { FooterText, LandingPageCard } from "~/components";
import { LANDING_PAGE_DATA } from "~/constant/dummy.constant";

const LandingPage = () => {
	return (
		<div className='flex flex-col items-center min-h-screen justify-between pt-[60px] pb-[30px] px-5 gap-[60px]'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />
			<div className='flex flex-col md:flex-row items-center justify-center gap-[60px] md:gap-[100px] '>
				{LANDING_PAGE_DATA.map((item, index) => {
					return <LandingPageCard {...item} key={index} />;
				})}
			</div>

			<FooterText />
		</div>
	);
};

export default LandingPage;
