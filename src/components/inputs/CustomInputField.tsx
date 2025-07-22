import React from "react";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	postIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	onViewPassword?: () => void;
	label?: string;
};

const CustomInputField = ({
	className,
	preIcon: PreIcon,
	postIcon: PostIcon,
	name,
	label,
	containerClassName,
	onViewPassword,
	...props
}: TProps) => {
	return (
		<div className={cn("gap-2 flex flex-col w-full", containerClassName)}>
			<label htmlFor={name} className='font-semibold text-sm'>
				{label}
			</label>

			<div
				className={cn(
					"px-4 gap-3 flex items-center border py-[13px] bg-white overflow-hidden border-border rounded-[4px] h-[50px]",
					className,
				)}
			>
				{PreIcon && <PreIcon className='size-6' />}

				<input
					id={name}
					name={name}
					className='flex-1 font-normal text-sm placeholder:text-text-300 focus:outline-none'
					{...props}
				/>

				{PostIcon && (
					<PostIcon
						className='size-6 cursor-pointer'
						onClick={onViewPassword}
					/>
				)}
			</div>
		</div>
	);
};

export default CustomInputField;
