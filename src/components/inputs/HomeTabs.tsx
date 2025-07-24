import { NavLink } from "react-router";
import { AddIcon } from "~/assets/svg";
import type { RESTAURANT_HOME_TABS } from "~/constant/dummy.constant";
import { cn } from "~/helper/utils";
import PrimaryButton from "../buttons/PrimaryButton";

type TProps = {
	data: (typeof RESTAURANT_HOME_TABS)[number][];
	onCreateTask?: () => void;
	containerClassName?: string;
};

const HomeTabs = ({ data, onCreateTask, containerClassName }: TProps) => {
	return (
		<div
			className={cn(
				"flex  flex-col md:flex-row items-end justify-end md:items-center self-center min-h-[51px]   gap-8 w-full md:w-auto md:gap-5 sticky bottom-0 md:relative z-10",
				containerClassName,
			)}
		>
			{onCreateTask && (
				<PrimaryButton
					text='+ Create Task'
					className='py-2 px-3 max-w-[99px] max-h-[30px] text-[12px] rounded-3xl mr-3  flex md:hidden'
					onClick={onCreateTask}
				/>
			)}

			<div
				className={cn(
					"flex items-center justify-between h-[50px] md:h-[68px] md:ml-20 md:max-w-[500px] py-[5px] md:py-[10px] px-5 md:rounded-[34px]   w-full md:border border-t border-border bg-white shadow-[0px_8px_8px_0px_#00000008] ",
					!onCreateTask && "md:ml-0",
				)}
			>
				{data.map((item, index) => (
					<NavLink
						to={item.navigate}
						key={index}
						className={({ isActive }) =>
							cn(
								"flex flex-col items-center gap-0.5 w-[120.6px] h-10 md:w-[153.33px] md:h-12 font-semibold text-xs transition hover:text-primary-400",
								isActive ? "text-primary-400" : "text-text-300",
							)
						}
					>
						<item.icon className='size-6 md:size-8' />
						<span>{item.label}</span>
					</NavLink>
				))}
			</div>

			{onCreateTask && (
				<div
					onClick={onCreateTask}
					className='rounded-full hidden md:flex items-center justify-center size-[60px] hover:bg-primary-400/90 bg-primary-400 border-2 border-white  shadow-[0px_2px_8px_0px_#00000040] cursor-pointer'
				>
					<AddIcon className='size-8' />
				</div>
			)}
		</div>
	);
};

export default HomeTabs;
