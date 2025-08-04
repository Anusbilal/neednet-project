import React, { useRef } from "react";
import { ImageCrossIcon } from "~/assets/svg";
import { cn, previewImage } from "~/helper/utils";

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	label?: string;
	image?: File;
	handleReset?: () => void;
};

const ImagePicker = ({
	className,
	name,
	label,
	containerClassName,
	placeholder,
	disabled,
	image,
	handleReset,
	...props
}: TProps) => {
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleClick = () => {
		if (fileInputRef.current) {
			fileInputRef.current.value = "";
			fileInputRef.current.click();
		}
	};

	return (
		<div className={cn("gap-3 flex flex-col w-full ", containerClassName)}>
			{label && (
				<label
					htmlFor={name}
					className={cn(
						"font-semibold text-sm cursor-pointer w-fit",
						disabled && "cursor-not-allowed",
					)}
				>
					{label}
				</label>
			)}

			<div
				className={cn(
					"rounded-[4px] overflow-hidden cursor-pointer  relative",
					image
						? "size-20 "
						: "flex items-center justify-center text-center border-[0.5px] border-dashed py-[15px] bg-background-100   border-text-300  h-10 w-full",
					className,
					disabled && "cursor-not-allowed",
				)}
				onClick={handleClick}
			>
				<input
					id={name}
					name={name}
					className='sr-only'
					{...props}
					type='file'
					accept='image/png, image/jpeg'
					ref={fileInputRef}
					disabled={disabled}
				/>

				{image && (
					<img
						src={previewImage(image)}
						className='w-full h-full object-cover'
						alt={name}
					/>
				)}

				{image && (
					<ImageCrossIcon
						className='absolute top-0.5 right-0.5'
						onClick={(e) => {
							e.stopPropagation();
							handleReset?.();
						}}
					/>
				)}

				<span className='text-sm font-semibold text-text-300'>
					{placeholder ?? "Upload Picture"}
				</span>
			</div>
		</div>
	);
};

export default ImagePicker;
