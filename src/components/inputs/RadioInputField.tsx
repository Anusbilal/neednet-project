import { useRef } from "react";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	label?: string;
};

const RadioInputField = ({
	containerClassName,
	className,
	label,
	checked,
	...props
}: TProps) => {
	const inputRef = useRef<HTMLInputElement>(null);

	const handleSelect = () => {
		if (inputRef.current) {
			inputRef.current.click();
		}
	};

	return (
		<div
			className={cn(
				"flex gap-2 items-center shrink-0 cursor-pointer",
				containerClassName,
			)}
			onClick={handleSelect}
		>
			<input
				type='radio'
				id={label}
				{...props}
				className='sr-only'
				ref={inputRef}
			/>

			<span
				className={cn(
					"size-5 rounded-full border  border-border bg-white flex items-center justify-center transition duration-300  shrink-0",
					checked && "border-primary-400",
					className,
				)}
			>
				{checked && (
					<span className='size-[14px] bg-primary-400 rounded-full shrink-0 transition duration-300 ' />
				)}
			</span>

			<label
				htmlFor={label}
				className='text-sm font-normal whitespace-nowrap shrink-0 cursor-pointer'
			>
				{label}
			</label>
		</div>
	);
};

export default RadioInputField;
