import type React from "react";
import { CrossIcon } from "~/assets/svg";
import { cn } from "~/helper/utils";

type TProps = {
	children: React.ReactNode;
	className?: string;
	onClickClose?: () => void;
};

const FormContainer = ({ children, className, onClickClose }: TProps) => {
	return (
		<div
			className={cn(
				"flex relative  flex-col md:p-10 px-4 bg-transparent md:bg-background-100 md:border-border md:border md:shadow-form md:rounded-[20px]",
				className,
			)}
		>
			{onClickClose && (
				<CrossIcon
					className='size-6 absolute md:top-10 md:right-10 top-2 right-4 cursor-pointer'
					onClick={onClickClose}
				/>
			)}

			{children}
		</div>
	);
};

export default FormContainer;
