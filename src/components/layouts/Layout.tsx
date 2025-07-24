import { LogoIcon } from "~/assets/svg";
import FooterText from "../footer/FooterText";

type TProps = {
	children: React.ReactNode;
	isFooter?: boolean;
};

const Layout = ({ children, isFooter = true }: TProps) => {
	return (
		<div className='flex flex-col  min-h-screen justify-between items-center pt-[40px]   gap-6'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			{children}

			{isFooter && <FooterText className='mb-[30px] ' />}
		</div>
	);
};

export default Layout;
