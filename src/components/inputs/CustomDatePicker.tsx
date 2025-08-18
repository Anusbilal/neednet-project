import { useQuery } from "@tanstack/react-query";
import DatePicker, { type DatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { ErrorIcon } from "~/assets/svg";
import { cn } from "~/helper/utils";

type TProps = DatePickerProps & {
	className?: string;
	containerClassName?: string;
	label?: string;
	name?: string;
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	postIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	errorMessage?: string;
};

const CustomDatePicker = ({
	className,
	containerClassName,
	label,
	preIcon: PreIcon,
	postIcon: PostIcon,
	name,
	errorMessage,
	disabled,
	...props
}: TProps) => {
	const { data: loading } = useQuery({
		queryKey: ["loading"],
		initialData: false,
		queryFn: () => false,
	});

	const isDisabled = disabled || loading;

	return (
		<div
			className={cn("gap-2 flex flex-col w-full relative", containerClassName)}
		>
			{label && (
				<label htmlFor={name} className='font-semibold text-sm'>
					{label}
				</label>
			)}

			<div
				className={cn(
					"px-4 gap-3 flex items-center border py-[13px] bg-white overflow-hidden border-border rounded-[4px] h-[50px] w-full",
					isDisabled && "bg-transparent",
					className,
				)}
			>
				{PreIcon && <PreIcon className='size-6 shrink-0' />}

				<DatePicker
					id={name}
					className='flex-1 font-normal text-sm placeholder:text-text-300 focus:outline-none bg-transparent  w-full'
					{...props}
					wrapperClassName='flex-1'
					disabled={isDisabled}
					timeIntervals={15}
				/>

				{PostIcon && <PostIcon className='size-6 !shrink-0 cursor-pointer' />}
			</div>

			{errorMessage && (
				<div className='flex items-center gap-1 absolute -bottom-5 text-xs text-danger-400'>
					<ErrorIcon className='size-4 shrink-0' />
					<span>{errorMessage}</span>
				</div>
			)}
		</div>
	);
};

export default CustomDatePicker;
