import {
	CallIcon,
	CarIcon,
	EmailIcon,
	LocationIcon,
	UserIcon,
} from "~/assets/svg";
import {
	CustomInputField,
	CustomPlacesAutocomplete,
	FormContainer,
	PrimaryButton,
	RadioInputField,
	TextButton,
} from "~/components";
import useRiderAccountDetails from "./rider-account-details.hook";
import { RIDER_PAYMENT_METHODS } from "~/constant/dummy.constant";
import { cn } from "~/helper/utils";
import { signOut } from "firebase/auth";
import { auth } from "~/firebase";

const RiderAccountDetails = () => {
	const {
		handleChange,
		handleSubmit,
		riderData,
		fieldErrors,
		handleSelectPlace,
		navigate,
		isButtonDisabled,
	} = useRiderAccountDetails();

	return (
		<FormContainer
			className=' gap-10 md:max-w-[960px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px] '>
					Account Details
				</span>
				<span className='font-normal text-sm '>
					Make money and work on your schedule.
				</span>
			</div>

			<form
				className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-[30px]'
				onSubmit={handleSubmit}
				id='riderAccountDetails'
			>
				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='name'
						preIcon={UserIcon}
						label='Your Name'
						placeholder='Enter your full name'
						value={riderData.name || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.name}
					/>

					<CustomInputField
						name='vehicle_number'
						preIcon={CarIcon}
						label='Vehicle Number'
						placeholder='Enter your vehicle number'
						value={riderData.vehicle_number || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.vehicle_number}
						type='number'
					/>
					<CustomInputField
						name='vehicle_type'
						preIcon={CarIcon}
						label='Vehicle Type'
						placeholder='Enter your vehicle type'
						value={riderData.vehicle_type || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.vehicle_type}
					/>
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-[30px] '>
					<CustomPlacesAutocomplete
						name='address'
						preIcon={LocationIcon}
						label='Address'
						placeholder='Enter your address'
						required
						errorMessage={fieldErrors?.address}
						onPlaceSelect={handleSelectPlace}
						value={riderData.address || ""}
						onChange={handleChange}
					/>

					<CustomInputField
						name='email'
						type='email'
						preIcon={EmailIcon}
						label='Email'
						placeholder='Enter your email address'
						value={riderData.email || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.email}
					/>

					<CustomInputField
						name='phone'
						preIcon={CallIcon}
						label='Phone'
						placeholder='Enter your phone'
						value={riderData.phone || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.phone}
						type='number'
					/>
				</div>

				<div className='flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-10 lg:col-span-3 lg:mt-[10px] '>
					<span className='font-semibold text-sm'>Payment Methods:</span>

					{RIDER_PAYMENT_METHODS.map((item, index) => {
						return (
							<div className='flex items-center gap-2 max-w-full' key={index}>
								<RadioInputField
									label={item?.label}
									checked={riderData?.payment_method === item?.value}
									name='payment_method'
									value={item?.value}
									onChange={handleChange}
									required
								/>

								<div
									className={cn(
										" transition-all duration-300",
										riderData?.payment_method === item.value
											? "max-w-[200px] opacity-100"
											: "max-w-0 opacity-0",
									)}
								>
									<CustomInputField
										name='payment_handle'
										placeholder='Handle'
										value={riderData.payment_handle || ""}
										onChange={handleChange}
										required
										errorMessage={fieldErrors?.payment_handle}
										className='h-8'
									/>
								</div>
							</div>
						);
					})}
				</div>
			</form>

			<PrimaryButton
				text='Update'
				type='submit'
				form='riderAccountDetails'
				disabled={isButtonDisabled}
			/>

			<span className='text-sm inline-flex gap-1 text-center self-center'>
				Are you looking to{" "}
				<TextButton
					text='change password?'
					onClick={() => {
						navigate("/rider/change-password");
					}}
				/>
			</span>

			<TextButton
				text='Logout'
				onClick={() => {
					signOut(auth);
					navigate("/login");
				}}
				className='text-danger-400 self-center'
			/>
		</FormContainer>
	);
};

export default RiderAccountDetails;
