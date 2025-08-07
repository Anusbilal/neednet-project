import {
	FormContainer,
	ImagePicker,
	PrimaryButton,
	RiderTaskDetailsCard,
} from "~/components";
import useRiderTaskDetails from "./task-details.hook";
import {
	BuildingIcon,
	DateIcon,
	DollarIcon,
	InfoIcon,
	ItemIcon,
	LocationIcon,
	PhoneIcon,
	RestaurantIcon,
} from "~/assets/svg";
import { cn } from "~/helper/utils";
import {
	RIDER_CURRENT_STATUS,
	RIDER_FILTER_MAPPING,
} from "~/constant/dummy.constant";
import { format } from "date-fns";

const TaskDetails = () => {
	const {
		navigate,
		setTaskData,
		taskData,
		restaurantData,
		handleUpdateTask,
		state,
		getDirection,
	} = useRiderTaskDetails();

	return (
		<FormContainer
			className='md:gap-10 gap-5 md:max-w-[960px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col gap-3 md:gap-2'>
				<div className='flex items-center gap-4 md:gap-5'>
					<span className='font-semibold md:text-[32px] text-[24px] '>
						{taskData.customer_name || "N/A"}
					</span>

					<a href={`tel:${taskData?.customer_phone || state.customer_phone}`}>
						<PhoneIcon />
					</a>
				</div>

				<span className='font-normal text-sm text-text-300 '>
					Task ID:{" "}
					<span className='font-bold text-text-300'>
						{taskData?.task_id} <span className='hidden md:inline'>•</span>
					</span>{" "}
					<span className='font-medium text-text-400 hidden md:inline'>
						{RIDER_CURRENT_STATUS[taskData?.status || state?.status]} at{" "}
						{taskData.updated_at
							? format(taskData.updated_at || state?.updated_at, "h:mm a")
							: "N/A"}
					</span>
				</span>

				<div className='font-medium -mt-2  text-sm text-text-400 inline md:hidden'>
					{RIDER_CURRENT_STATUS[taskData?.status || state?.status]} at{" "}
					{taskData.updated_at
						? format(taskData.updated_at || state?.updated_at, "h:mm a")
						: "N/A"}
				</div>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-8'>
				<div className='flex flex-col gap-5'>
					<span className='text-[20px] font-semibold text-text-300'>
						Pickup Details
					</span>

					<div className='rounded-[8px] p-5 flex flex-col border border-border bg-white  gap-5'>
						<RiderTaskDetailsCard
							label='Restaurant Name'
							text={restaurantData?.name || "N/A"}
							preIcon={RestaurantIcon}
						/>
						<RiderTaskDetailsCard
							label='Pickup Address'
							text={taskData.customer_address ?? "N/A"}
							preIcon={LocationIcon}
							onClickDirection={() =>
								getDirection(
									restaurantData?.location.lat,
									restaurantData?.location.lng,
								)
							}
						/>
						<RiderTaskDetailsCard
							label='Pickup Time'
							text={
								taskData?.pickup_time
									? format(
											taskData?.pickup_time || state?.pickup_time,
											"MMM dd, yyyy hh:mm a",
									  )
									: "N/A"
							}
							preIcon={DateIcon}
						/>
						<RiderTaskDetailsCard
							label='Items'
							text={String(taskData.items_count) || "0"}
							preIcon={ItemIcon}
						/>
					</div>
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-5'>
					<span className='text-[20px] font-semibold text-text-300'>
						Drop-off Details
					</span>

					<div className='rounded-[8px] p-5 flex flex-col border border-border bg-white  gap-5'>
						<RiderTaskDetailsCard
							label='Instruction'
							text={taskData.instruction || "N/A"}
							preIcon={InfoIcon}
						/>
						<RiderTaskDetailsCard
							label='Drop-off Address'
							text={taskData.customer_address || "N/A"}
							preIcon={BuildingIcon}
							onClickDirection={() =>
								getDirection(
									taskData?.customer_locations?.lat,
									taskData?.customer_locations?.lng,
								)
							}
						/>
						<RiderTaskDetailsCard
							label='Drop-off Time'
							text={
								taskData?.dropoff_time
									? format(
											taskData?.dropoff_time || state?.dropoff_time,
											"MMM dd, yyyy hh:mm a",
									  )
									: "N/A"
							}
							preIcon={DateIcon}
						/>

						<div className='grid grid-cols-2  gap-2 '>
							<RiderTaskDetailsCard
								label='Price'
								text={String(taskData.price) || "0"}
								preIcon={DollarIcon}
							/>
							<RiderTaskDetailsCard
								label='Tip'
								text={String(taskData.tip) || "0"}
							/>
						</div>
					</div>
				</div>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-5 text-sm  '>
				{(taskData?.status === "pickup" || taskData.status === "completed") &&
					taskData?.delivered_to === "Leave at the door" && (
						<ImagePicker
							label='Delivery Proof'
							onChange={(e) =>
								setTaskData((prev) => ({
									...prev,
									delivery_proof_url: e.target.files?.[0] as File,
								}))
							}
							image={taskData?.delivery_proof_url}
							name='delivery_proof_url'
							containerClassName='order-2 md:order-1'
							handleReset={() => {
								if (taskData.status !== "completed") {
									setTaskData((prev) => ({
										...prev,
										delivery_proof_url: undefined,
									}));
								}
							}}
							disabled={taskData.status === "completed"}
						/>
					)}
				<div className='flex flex-col gap-3 order-1 md:order-2'>
					<span className='font-semibold'>Delivered to:</span>
					<span>{taskData.delivered_to || "N/A"}</span>
				</div>
			</div>

			<PrimaryButton
				text={RIDER_FILTER_MAPPING[taskData.status!]}
				className={cn(
					"mt-5 md:mt-0",
					taskData.status === "expired" &&
						"bg-danger-400 hover:bg-danger-400/90",

					taskData.status === "pickup" &&
						"bg-success-400 hover:bg-success-400/90",
					taskData.status === "completed" &&
						"bg-primary-400 hover:bg-primary-400/90",
					taskData.status === "assigned" &&
						"bg-warning-400 hover:bg-warning-400/90",
				)}
				disabled={taskData.status === "completed"}
				onClick={handleUpdateTask}
			/>
		</FormContainer>
	);
};

export default TaskDetails;
