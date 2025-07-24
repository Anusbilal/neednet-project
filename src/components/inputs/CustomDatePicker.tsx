import DatePicker, { type DatePickerProps } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { cn } from "~/helper/utils";

type TProps = DatePickerProps & {
	className?: string;
	containerClassName?: string;
	label?: string;
	name?: string;
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	postIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
};

const CustomDatePicker = ({
	className,
	containerClassName,
	label,
	preIcon: PreIcon,
	postIcon: PostIcon,
	name,
	...props
}: TProps) => {
	return (
		<div className={cn("gap-2 flex flex-col w-full", containerClassName)}>
			{label && (
				<label htmlFor={name} className='font-semibold text-sm'>
					{label}
				</label>
			)}

			<div
				className={cn(
					"px-4 gap-3 flex items-center border py-[13px] bg-white overflow-hidden border-border rounded-[4px] h-[50px] w-full",
					props.disabled && "bg-transparent",
					className,
				)}
			>
				{PreIcon && <PreIcon className='size-6 shrink-0' />}

				<DatePicker
					id={name}
					className='flex-1 font-normal text-sm placeholder:text-text-300 focus:outline-none bg-transparent  w-full'
					{...props}
					wrapperClassName='flex-1'
				/>

				{PostIcon && <PostIcon className='size-6 !shrink-0 cursor-pointer' />}
			</div>
		</div>
	);
};

export default CustomDatePicker;
