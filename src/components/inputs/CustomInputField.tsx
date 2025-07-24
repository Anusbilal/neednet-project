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
		<div className={cn("gap-2 flex flex-col w-full ", containerClassName)}>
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

				<input
					id={name}
					name={name}
					className={cn(
						" font-normal text-sm placeholder:text-text-300 focus:outline-none w-full",
						props.type === "password" &&
							props.value &&
							"text-2xl font-bold tracking-wider",
					)}
					{...props}
				/>

				{PostIcon && (
					<PostIcon
						className='size-6 !shrink-0 cursor-pointer'
						onClick={onViewPassword}
					/>
				)}
			</div>
		</div>
	);
};

export default CustomInputField;
