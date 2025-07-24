import { PropagateLoader } from "react-spinners";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"button"> & {
	className?: string;
	text: string;
	isLoading?: boolean;
	icon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	iconClassName?: string;
};

const PrimaryButton = ({
	text,
	className,
	isLoading,
	icon: Icon,
	iconClassName,
	...props
}: TProps) => {
	return (
		<button
			className={cn(
				"bg-primary-400 h-[50px] rounded-[4px] flex items-center transition focus-visible:outline-none hover:bg-primary-400/90 justify-center cursor-pointer disabled:cursor-default text-white text-sm font-semibold  disabled:bg-primary-300",
				className,
			)}
			{...props}
			disabled={isLoading || props?.disabled}
		>
			{isLoading ? (
				<PropagateLoader color='#FFFFFF' size={22} className='mb-5' />
			) : (
				text
			)}

			{Icon && <Icon className={cn("size-3 ", iconClassName)} />}
		</button>
	);
};

export default PrimaryButton;
