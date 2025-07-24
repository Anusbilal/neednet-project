import { cn } from "~/helper/utils";

type TProps = {
	className?: string;
};

const FooterText = ({ className }: TProps) => {
	return (
		<span
			className={cn(
				"font-normal text-sm text-text-300  text-center",
				className,
			)}
		>
			Copyright © {new Date().getFullYear()} NeedNet LTD.
		</span>
	);
};

export default FooterText;
