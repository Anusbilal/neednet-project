import React, { useRef, useState } from "react";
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
	const [isLoading, setIsLoading] = useState(true);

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
					disabled={isLoading || disabled}
				/>

				{image && (
					<>
						{isLoading && (
							<div className='absolute inset-0 flex items-center justify-center bg-gray-100'>
								<div className='w-8 h-8 border-2 border-primary-400 border-t-transparent rounded-full animate-spin' />
							</div>
						)}
						<img
							src={previewImage(image)}
							alt={name}
							className={cn(
								"w-full h-full object-cover ",
								isLoading ? "invisible" : "visible",
							)}
							onLoad={() => setIsLoading(false)}
							onError={() => setIsLoading(false)}
						/>
					</>
				)}

				{!isLoading && image && (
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
