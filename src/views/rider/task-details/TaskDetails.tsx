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
import { FilterStatus } from "../my-task/my-task.hook";

const TaskDetails = () => {
	const { navigate, image, setImage, state } = useRiderTaskDetails();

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
						John D.
					</span>
					<PhoneIcon />
				</div>

				<span className='font-normal text-sm text-text-300 '>
					Task ID:{" "}
					<span className='font-bold text-text-300'>
						H9023-3ABH902 <span className='hidden md:inline'>•</span>
					</span>{" "}
					<span className='font-medium text-text-400 hidden md:inline'>
						Accepted at 7:20 PM
					</span>
				</span>

				<div className='font-medium -mt-2  text-sm text-text-400 inline md:hidden'>
					Accepted at 7:20 PM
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
							text='Kelis’s Restaurant'
							preIcon={RestaurantIcon}
						/>
						<RiderTaskDetailsCard
							label='Pickup Address'
							text='106 Arsenal Yards Blvd, Watertown, MA 02472'
							preIcon={LocationIcon}
							onClickDirection={() => {}}
						/>
						<RiderTaskDetailsCard
							label='Pickup Time'
							text='Jul 12, 2025 06:30 PM'
							preIcon={DateIcon}
						/>
						<RiderTaskDetailsCard label='Items' text='5' preIcon={ItemIcon} />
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
							text='Call the customer before reaching him.'
							preIcon={InfoIcon}
						/>
						<RiderTaskDetailsCard
							label='Drop-off Address'
							text='Block J, Floor 1, Apartment 24-1/J'
							preIcon={BuildingIcon}
							onClickDirection={() => {}}
						/>
						<RiderTaskDetailsCard
							label='Drop-off Time'
							text='Jul 12, 2025 07:00 PM'
							preIcon={DateIcon}
						/>

						<div className='grid grid-cols-2  gap-2 '>
							<RiderTaskDetailsCard
								label='Price'
								text='5'
								preIcon={DollarIcon}
							/>
							<RiderTaskDetailsCard label='Tip' text='0' />
						</div>
					</div>
				</div>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-5 text-sm  '>
				<ImagePicker
					label='Delivery Proof'
					onChange={(e) => setImage(e.target.files?.[0])}
					image={image}
					name='delivery_proof_url'
					containerClassName='order-2 md:order-1'
					handleReset={() => setImage(undefined)}
				/>
				<div className='flex flex-col gap-3 order-1 md:order-2'>
					<span className='font-semibold'>Delivered to:</span>
					<span>Leave at the door</span>
				</div>
			</div>

			<PrimaryButton
				text={FilterStatus[state.status]}
				className={cn(
					"mt-5 md:mt-0",
					state.status === "expired" && "bg-danger-400 hover:bg-danger-400/90",
					state.status === "completed" &&
						"bg-success-400 hover:bg-success-400/90",
					state.status === "assigned" &&
						"bg-primary-400 hover:bg-primary-400/90",
					state.status === "pickup" && "bg-warning-400 hover:bg-warning-400/90",
				)}
			/>
		</FormContainer>
	);
};

export default TaskDetails;
