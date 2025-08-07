import { DirectionIcon } from "~/assets/svg";
import { cn } from "~/helper/utils";

type TProps = {
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	label: string;
	onClickDirection?: () => void;
	text: string;
	classNameText?: string;
	className?: string;
	isRecipt?: boolean;
};

const RiderTaskDetailsCard = ({
	preIcon: PreIcon,
	label,
	onClickDirection,
	text,
	className,
	classNameText,
	isRecipt,
}: TProps) => {
	return (
		<div className='flex flex-col w-full '>
			<div className={cn("flex items-center justify-between gap-2", className)}>
				<span className='font-semibold text-sm  '>{label}</span>

				{onClickDirection && (
					<button
						className='flex items-center gap-1 cursor-pointer'
						onClick={onClickDirection}
					>
						<DirectionIcon />
						<span className='font-semibold text-xs text-primary-400'>
							Get Direction
						</span>
					</button>
				)}
			</div>
			<div
				className={cn(
					"gap-3 flex items-center py-[13px] overflow-hidden",
					isRecipt ? "h-[50px]" : "min-h-[50px]",
				)}
			>
				{PreIcon && (
					<PreIcon
						className={cn("size-6 shrink-0 ", !isRecipt && "self-start")}
					/>
				)}

				<span className={cn("font-normal text-sm  ", classNameText)}>
					{text}
				</span>
			</div>
		</div>
	);
};

export default RiderTaskDetailsCard;
