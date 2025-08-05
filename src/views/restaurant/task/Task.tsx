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
	CustomPlacesAutocomplete,
	ExpiryTimer,
} from "~/components";
import { DELIVERY_OPTIONS, FILTER_MAPPING } from "~/constant/dummy.constant";
import useRestaurantTask from "./task.hook";
import { cn } from "~/helper/utils";
import { format } from "date-fns";

const Task = () => {
	const {
		handleChange,
		handleSubmit,
		taskData,
		navigate,
		isCreate,
		handleDatePicker,
		fieldErrors,
		handleSelectPlace,
		isSubmitDisabled,
		state,
		handleCancelTask,
	} = useRestaurantTask();

	return (
		<FormContainer
			className='gap-10 md:max-w-[960px] w-full'
			onClickClose={() => navigate(-1)}
		>
			<div className='flex flex-col gap-3 md:gap-2'>
				<span className='font-semibold md:text-[32px] text-[24px] '>
					{isCreate ? "Create Task" : "Task Details"}
				</span>
				<span className='font-normal text-sm text-text-300'>
					Task ID:{" "}
					<span className='font-bold text-text-300'>
						{taskData?.task_id}{" "}
						<span className='hidden md:inline '>{!isCreate && "•"}</span>{" "}
					</span>{" "}
					{!isCreate && (
						<span className='font-medium text-text-400 hidden md:inline '>
							{taskData?.status === "pending" ? (
								<>
									Expiring in{" "}
									<ExpiryTimer date={taskData?.created_at as string} />
								</>
							) : (
								`${FILTER_MAPPING[taskData?.status || ""]} at 
					${taskData.updated_at ? format(taskData.updated_at, "h:mm a") : "N/A"}`
							)}
						</span>
					)}
				</span>

				{!isCreate && (
					<div className='font-medium -mt-2 text-base  flex md:hidden'>
						{taskData?.status === "pending" ? (
							<>
								Expiring in{" "}
								<ExpiryTimer date={taskData?.created_at as string} />
							</>
						) : (
							`${FILTER_MAPPING[taskData?.status || ""]} at 
					${taskData.updated_at ? format(taskData.updated_at, "h:mm a") : "N/A"}`
						)}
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
						onChange={handleChange}
						errorMessage={fieldErrors?.customer_name}
						disabled={isSubmitDisabled}
					/>

					<CustomInputField
						name='customer_phone'
						preIcon={CallIcon}
						label='Customer Phone'
						placeholder='Enter phone'
						required
						value={taskData.customer_phone || ""}
						onChange={handleChange}
						type='number'
						errorMessage={fieldErrors?.customer_phone}
						disabled={isSubmitDisabled}
					/>
					<CustomInputField
						name='customer_email'
						preIcon={EmailIcon}
						label='Customer Email'
						placeholder='Enter email'
						required
						value={taskData.customer_email || ""}
						onChange={handleChange}
						type='email'
						errorMessage={fieldErrors?.customer_email}
						disabled={isSubmitDisabled}
					/>

					<CustomPlacesAutocomplete
						name='customer_address'
						preIcon={LocationIcon}
						label='Customer Address'
						placeholder='Enter address'
						required
						value={taskData.customer_address || ""}
						onChange={handleChange}
						onPlaceSelect={handleSelectPlace}
						errorMessage={
							fieldErrors?.customer_address || fieldErrors?.customer_city
						}
						disabled={isSubmitDisabled}
					/>

					<CustomInputField
						name='customer_apt_suite_building'
						preIcon={BuildingIcon}
						label='Customer Apartment/Suite/Building'
						placeholder='Enter apartment/suite/Building'
						required
						value={taskData.customer_apt_suite_building || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.customer_apt_suite_building}
						disabled={isSubmitDisabled}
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
						onChange={handleChange}
						errorMessage={
							(fieldErrors?.items_count && String(fieldErrors?.items_count)) ||
							""
						}
						disabled={isSubmitDisabled}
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
							onChange={handleChange}
							errorMessage={
								(fieldErrors?.price && String(fieldErrors?.price)) || ""
							}
							disabled={isSubmitDisabled}
						/>

						<CustomInputField
							name='tip'
							type='number'
							label='Tip'
							placeholder='Tip (optional)'
							value={taskData.tip || ""}
							onChange={handleChange}
							errorMessage={
								(fieldErrors?.tip && String(fieldErrors?.tip)) || ""
							}
							disabled={isSubmitDisabled}
						/>
					</div>

					<CustomInputField
						name='instruction'
						preIcon={InfoIcon}
						label='Instruction'
						placeholder='Enter instruction for delivery person'
						required
						value={taskData.instruction || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.instruction || ""}
						disabled={isSubmitDisabled}
					/>
					<CustomDatePicker
						name='pickup_time'
						label='Pickup Time'
						required
						selected={
							typeof taskData.pickup_time === "string"
								? new Date(taskData.pickup_time)
								: (taskData.pickup_time as Date) || (state?.pickup_time as Date)
						}
						onChange={(date) => handleDatePicker(date, "pickup_time")}
						placeholderText='Select pickup date/time'
						dateFormat='MMMM d, yyyy h:mm aa'
						preIcon={DateIcon}
						showTimeSelect
						errorMessage={
							(fieldErrors?.pickup_time && String(fieldErrors?.pickup_time)) ||
							""
						}
						disabled={isSubmitDisabled}
					/>

					<CustomDatePicker
						name='dropoff_time'
						label='Drop-off Time'
						placeholderText='Select drop-off date/time'
						required
						selected={
							typeof taskData.dropoff_time === "string"
								? new Date(taskData.dropoff_time)
								: (taskData.dropoff_time as Date) ||
								  (state?.dropoff_time as Date)
						}
						onChange={(date) => handleDatePicker(date, "dropoff_time")}
						dateFormat='MMMM d, yyyy h:mm aa'
						preIcon={DateIcon}
						showTimeSelect
						errorMessage={
							(fieldErrors?.dropoff_time &&
								String(fieldErrors?.dropoff_time)) ||
							""
						}
						disabled={isSubmitDisabled}
					/>
				</div>

				<div className='flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-10 lg:col-span-3 lg:mt-[10px] '>
					<span className='font-semibold text-sm'>Delivered to:</span>

					{DELIVERY_OPTIONS.map((item, index) => {
						return (
							<div className='flex items-center gap-2 max-w-full' key={index}>
								<RadioInputField
									label={item?.label}
									checked={taskData?.delivered_to === item?.label}
									name='delivered_to'
									value={item?.label}
									onChange={handleChange}
									required={isCreate}
									disabled={isSubmitDisabled}
								/>
							</div>
						);
					})}
				</div>
			</form>

			<PrimaryButton
				text={
					isCreate
						? "Post a Task"
						: taskData?.status === "expired"
						? "Restore Task"
						: "Update Task"
				}
				type='submit'
				form={isCreate ? "task-create" : "task-update"}
				disabled={isSubmitDisabled}
				className={cn(
					isSubmitDisabled && "disabled:bg-border disabled:text-text-300",
				)}
			/>

			{!taskData?.assigned_to &&
				taskData?.status === "pending" &&
				!isCreate && (
					<TextButton
						text='Cancel Task'
						onClick={handleCancelTask}
						type='button'
						className='text-danger-400 self-center'
					/>
				)}
		</FormContainer>
	);
};

export default Task;
