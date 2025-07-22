import { PropagateLoader } from "react-spinners";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"button"> & {
	className?: string;
	text: string;
	isLoading?: boolean;
};

const PrimaryButton = ({ text, className, isLoading, ...props }: TProps) => {
	return (
		<button
			className={cn(
				"bg-primary-400 h-[50px] rounded-[4px] flex items-center hover:bg-primary-400/90 justify-center cursor-pointer disabled:cursor-default text-white text-sm font-semibold  disabled:bg-primary-300",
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
		</button>
	);
};

export default PrimaryButton;
