import { CrossIcon, SearchIcon } from "~/assets/svg";
import CustomInputField from "./CustomInputField";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	onClickCross?: () => void;
};

const SearchInput = ({
	className,
	containerClassName,
	onClickCross,
	...props
}: TProps) => {
	return (
		<div
			className={cn(
				"flex items-center justify-center gap-4 md:gap-6",
				containerClassName,
			)}
		>
			<CustomInputField
				containerClassName='max-w-[600px]'
				className={cn("rounded-[20px] h-10", className)}
				postIcon={SearchIcon}
				{...props}
			/>

			<CrossIcon className='cursor-pointer shrink-0' onClick={onClickCross} />
		</div>
	);
};

export default SearchInput;
