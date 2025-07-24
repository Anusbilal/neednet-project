import { LogoIcon } from "~/assets/svg";
import FooterText from "../footer/FooterText";
import { cn } from "~/helper/utils";

type TProps = {
	children: React.ReactNode;
	isFooter?: boolean;
	className?: string;
};

const Layout = ({ children, isFooter = true, className }: TProps) => {
	return (
		<div
			className={cn(
				"flex flex-col  min-h-screen justify-between items-center pt-[40px]",
				className,
			)}
		>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			{children}

			{isFooter && <FooterText className='mb-[30px] ' />}
		</div>
	);
};

export default Layout;
