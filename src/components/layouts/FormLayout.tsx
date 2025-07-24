import { LogoIcon } from "~/assets/svg";
import { FooterText } from "..";
import { Outlet } from "react-router";

const FormLayout = () => {
	return (
		<div className='flex flex-col md:bg-white  min-h-screen items-center justify-center pt-[40px] pb-[30px] md:px-5 px-0  gap-10'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			<Outlet />

			<FooterText />
		</div>
	);
};

export default FormLayout;
