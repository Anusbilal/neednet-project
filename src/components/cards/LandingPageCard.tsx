import { ArrowIcon } from "~/assets/svg";
import type { LANDING_PAGE_DATA } from "~/constant/dummy.constant";
import TextButton from "../buttons/TextButton";
import { useNavigate } from "react-router";

type TProps = (typeof LANDING_PAGE_DATA)[number] & {};

const LandingPageCard = ({
	image,
	call_to_action,
	description,
	title,
}: TProps) => {
	const navigate = useNavigate();
	return (
		<div className='flex flex-row md:flex-col items-center gap-3 md:gap-4'>
			<img
				src={image}
				alt={title}
				className='md:h-[220px] h-auto w-[120px] md:w-auto'
			/>

			<div className='flex flex-col gap-3 md:items-center text-start md:text-center'>
				<span className='font-semibold text-[20px] '>{title}</span>
				<span className='font-normal text-sm min-[500px]:max-w-[200px]'>
					{description}
				</span>

				<TextButton
					text={call_to_action.text}
					onClick={() => {
						navigate(call_to_action.link);
					}}
					icon={ArrowIcon}
					className='group'
					iconClassName='transition-transform group-hover:translate-x-1 duration-500 '
				/>
			</div>
		</div>
	);
};

export default LandingPageCard;
