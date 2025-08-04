import { useQuery } from "@tanstack/react-query";
import React from "react";
import { ErrorIcon } from "~/assets/svg";
import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	postIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	onViewPassword?: () => void;
	label?: string;
	errorMessage?: string;
};

const CustomInputField = ({
	className,
	preIcon: PreIcon,
	postIcon: PostIcon,
	name,
	label,
	containerClassName,
	onViewPassword,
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

				<input
					id={name}
					name={name}
					className={cn(
						" font-normal text-sm placeholder:text-text-300 focus:outline-none w-full",
						props.type === "password" &&
							props.value &&
							"text-xl font-bold tracking-wider",
					)}
					disabled={isDisabled}
					{...props}
				/>

				{PostIcon && (
					<PostIcon
						className='size-6 !shrink-0 cursor-pointer'
						onClick={onViewPassword}
					/>
				)}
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

export default CustomInputField;
