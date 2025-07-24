import {
	UserIcon,
	LocationIcon,
	EmailIcon,
	CallIcon,
	BuildingIcon,
	ItemIcon,
	DollarIcon,
	InfoIcon,
	DateIcon,
} from "~/assets/svg";
import {
	FormContainer,
	CustomInputField,
	RadioInputField,
	PrimaryButton,
	TextButton,
	CustomDatePicker,
} from "~/components";
import { DELIVERY_OPTIONS } from "~/constant/dummy.constant";
import useRestaurantTask from "./task.hook";
import { cn } from "~/helper/utils";

const Task = () => {
	const {
		handleChange,
		handleSubmit,
		loading,
		taskData,
		setTaskData,
		navigate,
		isCreate,
		handleDatePicker,
	} = useRestaurantTask();

	return (
		<FormContainer
			className='gap-10 md:max-w-[960px] w-full'
			onClickClose={() => navigate("/restaurant/home")}
		>
			<div className='flex flex-col gap-3 md:gap-2'>
				<span className='font-semibold md:text-[32px] text-[24px] '>
					{isCreate ? "Create Task" : "Task Details"}
				</span>
				<span className='font-normal text-sm text-text-300'>
					Task ID:{" "}
					<span className='font-bold text-text-300'>
						{taskData?.task_id || "H9023-3ABH902"}{" "}
						<span className='hidden md:inline '>{!isCreate && "•"}</span>{" "}
					</span>{" "}
					{!isCreate && (
						<span className='font-medium text-text-400 hidden md:inline '>
							Expiring in 5 minutes
						</span>
					)}
				</span>

				{!isCreate && (
					<div className='font-medium -mt-2 text-base  flex md:hidden'>
						Expiring in 5 minutes
					</div>
				)}
			</div>

			<form
				className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-[30px]'
				onSubmit={handleSubmit}
				id={isCreate ? "task-create" : "task-update"}
			>
				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='customer_name'
						preIcon={UserIcon}
						label='Customer Name'
						placeholder='Enter name'
						required
						value={taskData.customer_name || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
					/>

					<CustomInputField
						name='customer_phone'
						preIcon={CallIcon}
						label='Customer Phone'
						placeholder='Enter phone'
						required
						value={taskData.customer_phone || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
						type='number'
					/>
					<CustomInputField
						name='customer_email'
						preIcon={EmailIcon}
						label='Customer Email'
						placeholder='Enter email'
						required
						value={taskData.customer_email || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
						type='email'
					/>

					<CustomInputField
						name='customer_address'
						preIcon={LocationIcon}
						label='Customer Address'
						placeholder='Enter address'
						required
						value={taskData.customer_address || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
					/>

					<CustomInputField
						name='customer_apt_suite_building'
						preIcon={BuildingIcon}
						label='Customer Apartment/Suite/Building'
						placeholder='Enter apartment/suite/Building'
						required
						value={taskData.customer_apt_suite_building || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
					/>
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='items_count'
						preIcon={ItemIcon}
						label='Items/Package'
						placeholder='Number of items'
						required
						type='number'
						value={taskData.items_count || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
					/>

					<div className='grid grid-cols-2  gap-2 '>
						<CustomInputField
							name='price'
							type='number'
							preIcon={DollarIcon}
							label='Price'
							placeholder='Price'
							required
							value={taskData.price || ""}
							onChange={handleChange(setTaskData)}
							disabled={loading}
						/>

						<CustomInputField
							name='tip'
							type='number'
							label='Tip'
							placeholder='Tip (optional)'
							value={taskData.tip || ""}
							onChange={handleChange(setTaskData)}
							disabled={loading}
						/>
					</div>

					<CustomInputField
						name='instruction'
						preIcon={InfoIcon}
						label='Instruction'
						placeholder='Enter instruction for delivery person'
						required
						value={taskData.instruction || ""}
						onChange={handleChange(setTaskData)}
						disabled={loading}
					/>
					<CustomDatePicker
						name='pickup_time'
						label='Pickup Time'
						required
						selected={taskData.pickup_time}
						onChange={(date) => handleDatePicker(date, "pickup_time")}
						disabled={loading}
						placeholderText='Select pickup date/time'
						dateFormat='MMMM d, yyyy h:mm aa'
						preIcon={DateIcon}
						showTimeSelect
					/>

					<CustomDatePicker
						name='dropoff_time'
						label='Drop-off Time'
						placeholderText='Select drop-off date/time'
						required
						selected={taskData.dropoff_time}
						onChange={(date) => handleDatePicker(date, "dropoff_time")}
						disabled={loading}
						dateFormat='MMMM d, yyyy h:mm aa'
						preIcon={DateIcon}
						showTimeSelect
					/>
				</div>

				<div className='flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-10 lg:col-span-3 lg:mt-[10px] '>
					<span className='font-semibold text-sm'>Delivered to:</span>

					{DELIVERY_OPTIONS.map((item, index) => {
						return (
							<div className='flex items-center gap-2 max-w-full' key={index}>
								<RadioInputField
									label={item?.label}
									checked={taskData?.delivered_to === item?.value}
									name='delivered_to'
									value={item?.value}
									onChange={handleChange(setTaskData)}
									required
								/>
							</div>
						);
					})}
				</div>
			</form>

			<PrimaryButton
				text={isCreate ? "Post a Task" : "Update Task"}
				type='submit'
				isLoading={loading}
				form={isCreate ? "task-create" : "task-update"}
				className={cn(!isCreate && "disabled:bg-border disabled:text-text-300")}
			/>

			{!isCreate && (
				<TextButton
					text='Cancel Task'
					onClick={() => {
						navigate("/restaurant/home");
					}}
					className='text-danger-400 self-center'
				/>
			)}
		</FormContainer>
	);
};

export default Task;
