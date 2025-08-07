import {
	Chevron,
	CustomerIcon,
	DeliveryIcon,
	ExpiryIcon,
	PrinterIcon,
} from "~/assets/svg";
import PrimaryButton from "../buttons/PrimaryButton";
import { cn, customLocale } from "~/helper/utils";
import type { TTask } from "~/types/tasks.types";
import { format, formatDistanceToNow } from "date-fns";
import ExpiryTimer from "../timer/ExpiryTimer";
import { useQuery } from "@tanstack/react-query";
import { getRiderByID } from "~/services/rider.service";
import { FILTER_MAPPING } from "~/constant/dummy.constant";

type TProps = TTask & {
	onClick?: () => void;
	handlePrintReceipt?: () => void;
};
const RestaurantTaskCard = ({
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
	assigned_to,
	handlePrintReceipt,
	tracking_id,
}: TProps) => {
	const { data } = useQuery({
		queryKey: [`rider/${assigned_to}`, assigned_to],
		queryFn: () => getRiderByID(assigned_to),
		enabled: !!assigned_to,
	});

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

				<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal'>
					<span className='font-semibold text-primary-400'>Expiry</span>
					<span className='font-medium text-text-300 md:block hidden'>
						{customer_city} •{" "}
						{formatDistanceToNow(new Date(created_at), {
							addSuffix: true,
							locale: customLocale,
						})}
					</span>

					{status === "pending" ? (
						<span>
							Expiring in <ExpiryTimer date={created_at as string} />
						</span>
					) : status === "expired" ? (
						<PrimaryButton
							text={status}
							className={cn(
								"h-[30px] md:h-6 w-[130px] justify-between gap-[10px] px-3 capitalize rounded-[20px] text-xs text-background-100 bg-danger-400 hover:bg-danger-400/90",
							)}
							icon={Chevron}
						/>
					) : (
						<>
							{status !== "cancelled" && (
								<span className='font-semibold'>
									{data?.name}{" "}
									<span className='text-text-300 text-xs'>(Assigned)</span>
								</span>
							)}

							<PrimaryButton
								text={FILTER_MAPPING[status]}
								className={cn(
									"h-[30px] md:h-6 w-[130px] justify-between gap-[10px] px-3 capitalize rounded-[20px] text-xs text-background-100 ",
									status === "completed" &&
										"bg-success-400 hover:bg-success-400/90",
									status === "assigned" &&
										"bg-primary-400 hover:bg-primary-400/90",
									status === "pickup" &&
										"bg-warning-400 hover:bg-warning-400/90",
									status === "cancelled" && "bg-text-300 hover:bg-text-300/90",
								)}
								isLoading={false}
								icon={Chevron}
							/>
						</>
					)}
				</div>
			</div>

			<PrinterIcon
				className='size-8 absolute bottom-3 right-2 md:right-3'
				onClick={(e) => {
					e.stopPropagation();
					if (handlePrintReceipt) {
						handlePrintReceipt();
					}
				}}
			/>
		</div>
	);
};

export default RestaurantTaskCard;
