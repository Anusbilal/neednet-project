import {
	Chevron,
	CustomerIcon,
	DeliveryIcon,
	ExpiryIcon,
	PrinterIcon,
} from "~/assets/svg";
import type { RESTAURANT_HOME_DATA } from "~/constant/dummy.constant";
import PrimaryButton from "../buttons/PrimaryButton";
import { cn } from "~/helper/utils";

type TProps = (typeof RESTAURANT_HOME_DATA)[number] & {
	onClick?: () => void;
};
const RestaurantTaskCard = ({
	customer,
	delivery,
	expiry,
	onClick,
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
							{customer.name}
						</span>
						<span>{customer.id}</span>
						<span className=' font-medium text-text-300'>
							Tracking # {customer.tracking_id}
						</span>
					</div>
				</div>

				<span className='font-semibold text-xs text-text-300 md:hidden block'>
					{expiry.location} • {expiry.time_ago}
				</span>
			</div>

			<div className='w-px bg-border h-[92px]  hidden md:block' />

			<div className='flex gap-2 md:gap-5'>
				<DeliveryIcon className='size-8' />

				<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal'>
					<span className='font-semibold text-primary-400'>Delivery</span>
					<span>
						{delivery.items} •{" "}
						<span className='font-semibold'>{delivery.price}</span>
					</span>
					<span>
						Pickup:{" "}
						<span className='font-semibold'>{delivery.pickup_time}</span>
					</span>
					<span>
						Drop-off:{" "}
						<span className='font-semibold'>{delivery.dropoff_time}</span>
					</span>
				</div>
			</div>

			<div className='w-px bg-border h-[92px]  hidden md:block' />

			<div className='flex gap-2 md:gap-5'>
				<ExpiryIcon className='size-8' />

				<div className='flex flex-col gap-1 md:gap-2 text-sm font-normal'>
					<span className='font-semibold text-primary-400'>Expiry</span>
					<span className='font-medium text-text-300 md:block hidden'>
						{expiry.location} • {expiry.time_ago}
					</span>

					{expiry.time_remaining ? (
						<span>
							Expiring in{" "}
							<span className='font-semibold'>{expiry.time_remaining}</span>
						</span>
					) : expiry.status === "expired" ? (
						<PrimaryButton
							text={expiry.status}
							className={cn(
								"h-[30px] md:h-6 w-[130px] justify-between gap-[10px] px-3 capitalize rounded-[20px] text-xs text-background-100 bg-danger-400 hover:bg-danger-400/90",
							)}
							icon={Chevron}
						/>
					) : (
						<>
							<span className='font-semibold'>
								James Ford{" "}
								<span className='text-text-300 text-xs'>(Assigned)</span>
							</span>

							<PrimaryButton
								text={expiry.status}
								className={cn(
									"h-[30px] md:h-6 w-[130px] justify-between gap-[10px] px-3 capitalize rounded-[20px] text-xs text-background-100 ",
									expiry.status === "completed" &&
										"bg-success-400 hover:bg-success-400/90",
									expiry.status === "assigned" &&
										"bg-primary-400 hover:bg-primary-400/90",
									expiry.status === "pickup" &&
										"bg-warning-400 hover:bg-warning-400/90",
								)}
								icon={Chevron}
							/>
						</>
					)}
				</div>
			</div>

			<PrinterIcon className='size-8 absolute bottom-3 right-2 md:right-3' />
		</div>
	);
};

export default RestaurantTaskCard;
