import { DirectionIcon } from "~/assets/svg";

type TProps = {
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	label: string;
	onClickDirection?: () => void;
	text: string;
};

const RiderTaskDetailsCard = ({
	preIcon: PreIcon,
	label,
	onClickDirection,
	text,
}: TProps) => {
	return (
		<div className='flex flex-col w-full'>
			<div className='flex items-center justify-between gap-2'>
				<span className='font-semibold text-sm'>{label}</span>

				{onClickDirection && (
					<button
						className='flex items-center gap-1'
						onClick={onClickDirection}
					>
						<DirectionIcon />
						<span className='font-semibold text-xs text-primary-400'>
							Get Direction
						</span>
					</button>
				)}
			</div>
			<div className='gap-3 flex items-center py-[13px] overflow-hidden  h-[50px] '>
				{PreIcon && <PreIcon className='size-6' />}

				<span className='font-normal text-sm'>{text}</span>
			</div>
		</div>
	);
};

export default RiderTaskDetailsCard;
