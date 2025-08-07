import { Chevron, CustomerIcon, DeliveryIcon, ExpiryIcon } from "~/assets/svg";
import PrimaryButton from "../buttons/PrimaryButton";
import { cn, customLocale } from "~/helper/utils";
import type { TTask } from "~/types/tasks.types";
import { format, formatDistanceToNow } from "date-fns";
import {
	RIDER_CURRENT_STATUS,
	RIDER_FILTER_MAPPING,
} from "~/constant/dummy.constant";
import { ExpiryTimer } from "..";

type TProps = TTask & {
	onClick?: () => void;
	onClickStatusButton?: () => void;
	isMyTask?: boolean;
};

const RiderTaskCard = ({
	task_id,
	customer_name,
	items_count,
	price,
	pickup_time,
	dropoff_time,
	status,
	customer_city,
	created_at,
	onClick,
	isMyTask,
	onClickStatusButton,
	updated_at,
	tracking_id,
}: TProps) => {
	return (
		<div
			onClick={onClick}
			className='pl-3 pr-2 py-4 md:p-6 gap-3 relative cursor-pointer md:gap-5 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] rounded-[8px] border border-border bg-white  '
		>
			<div className='flex justify-between gap-2'>
				<div className='flex gap-2 md:gap-5'>
					<CustomerIcon className='size-8' />

					<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal'>
						<span className='text-[20px] font-bold text-primary-400'>
							{customer_name}
						</span>
						<span># {task_id}</span>
						<span className=' font-medium text-text-300'>
							Tracking # {tracking_id}
						</span>
					</div>
				</div>

				<span className='font-semibold text-xs text-text-300 md:hidden block'>
					{customer_city} •{" "}
					{formatDistanceToNow(new Date(created_at), {
						addSuffix: true,
						locale: customLocale,
					})}
				</span>
			</div>

			<div className='w-px bg-border h-[92px]  hidden md:block' />

			<div className='flex gap-2 md:gap-5'>
				<DeliveryIcon className='size-8' />

				<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal'>
					<span className='font-semibold text-primary-400'>Delivery</span>
					<span>
						{items_count} Items •{" "}
						<span className='font-semibold'>{price} USD</span>
					</span>
					<span>
						Pickup:{" "}
						<span className='font-semibold'>
							{format(pickup_time, "d/M, h:mm a")}
						</span>
					</span>
					<span>
						Drop-off:{" "}
						<span className='font-semibold'>
							{format(dropoff_time, "d/M, h:mm a")}
						</span>
					</span>
				</div>
			</div>

			<div className='w-px bg-border h-[92px]  hidden md:block' />

			<div className='flex gap-2 md:gap-5'>
				<ExpiryIcon className='size-8' />

				<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal w-full'>
					<span className='font-semibold text-primary-400'>Expiry</span>
					<span className='font-medium text-text-300 md:block hidden'>
						{customer_city} •{" "}
						{formatDistanceToNow(new Date(created_at), {
							addSuffix: true,
							locale: customLocale,
						})}
					</span>

					{status === "expired" ? (
						<PrimaryButton
							text={RIDER_FILTER_MAPPING[status]}
							className={cn(
								"h-[30px] md:h-6 w-full justify-center md:w-[130px] md:justify-between gap-[10px] px-3 capitalize rounded-[20px] text-xs text-background-100 bg-danger-400 hover:bg-danger-400/90",
							)}
							icon={Chevron}
						/>
					) : (
						<>
							<span>
								{isMyTask
									? `${RIDER_CURRENT_STATUS[status]} at`
									: "Expiring in"}{" "}
								<span className='font-semibold'>
									{isMyTask ? (
										format(updated_at, "h:mm a")
									) : (
										<ExpiryTimer date={created_at as string} />
									)}
								</span>
							</span>

							<PrimaryButton
								text={RIDER_FILTER_MAPPING[status]}
								className={cn(
									"h-[30px] md:h-6 w-full justify-center md:w-[130px] md:justify-between gap-[10px] px-3  rounded-[20px] text-xs text-background-100 ",
									status === "pickup" &&
										"bg-success-400 hover:bg-success-400/90",
									status === "completed" &&
										"bg-primary-400 hover:bg-primary-400/90",
									status === "assigned" &&
										"bg-warning-400 hover:bg-warning-400/90",
								)}
								icon={Chevron}
								onClick={(e) => {
									e.stopPropagation();
									onClickStatusButton?.();
								}}
								isLoading={false}
								disabled={status === "completed"}
							/>
						</>
					)}
				</div>
			</div>
		</div>
	);
};

export default RiderTaskCard;
