import {
	CallIcon,
	CarIcon,
	EmailIcon,
	EyeCloseIcon,
	EyeIcon,
	LocationIcon,
	PasswordIcon,
	UserIcon,
} from "~/assets/svg";
import {
	CustomInputField,
	CustomPlacesAutocomplete,
	FormContainer,
	PrimaryButton,
	TextButton,
} from "~/components";
import useRiderRegistration from "./register-rider.hook";

const RegisterRider = () => {
	const {
		setShowPassword,
		showPassword,
		handleSubmit,
		handleChange,
		fieldErrors,
		handleSelectPlace,
		navigate,
		riderData,
	} = useRiderRegistration();

	return (
		<FormContainer className=' gap-10 md:max-w-[960px] w-full'>
			<div className='flex flex-col gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px] '>
					Become a Rider
				</span>
				<span className='font-normal text-sm '>
					Make money and work on your schedule.
				</span>
			</div>

			<form
				className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-[30px]'
				onSubmit={handleSubmit}
				id='registerRider'
			>
				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='name'
						preIcon={UserIcon}
						label='Your Name'
						placeholder='Enter your full name'
						required
						value={riderData.name || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.name}
					/>

					<CustomInputField
						name='vehicle_number'
						preIcon={CarIcon}
						label='Vehicle Number'
						placeholder='Enter your vehicle number'
						required
						value={riderData.vehicle_number || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.vehicle_number}
						type='number'
					/>
					<CustomInputField
						name='vehicle_type'
						preIcon={CarIcon}
						label='Vehicle Type'
						placeholder='Enter your vehicle type'
						required
						value={riderData.vehicle_type || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.vehicle_type}
					/>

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
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='email'
						type='email'
						preIcon={EmailIcon}
						label='Email'
						placeholder='Enter your email address'
						required
						value={riderData.email || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.email}
					/>

					<CustomInputField
						name='phone'
						preIcon={CallIcon}
						label='Phone'
						placeholder='Enter your phone'
						required
						value={riderData.phone || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.phone}
						type='number'
					/>

					<CustomInputField
						name='password'
						type={showPassword.password ? "text" : "password"}
						preIcon={PasswordIcon}
						label='Password'
						placeholder='Enter your password'
						postIcon={showPassword.password ? EyeCloseIcon : EyeIcon}
						onViewPassword={() =>
							setShowPassword((prev) => ({
								...prev,
								password: !prev.password,
							}))
						}
						required
						value={riderData.password || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.password}
					/>

					<CustomInputField
						name='confirm_password'
						type={showPassword.confirmPassword ? "text" : "password"}
						preIcon={PasswordIcon}
						label='Confirm Password'
						placeholder='Enter your password'
						postIcon={showPassword.confirmPassword ? EyeCloseIcon : EyeIcon}
						onViewPassword={() =>
							setShowPassword((prev) => ({
								...prev,
								confirmPassword: !prev.confirmPassword,
							}))
						}
						required
						value={riderData.confirm_password || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.confirm_password}
					/>
				</div>
			</form>

			<PrimaryButton text='Register' type='submit' form='registerRider' />

			<span className='text-sm inline-flex gap-1 text-center self-center'>
				Don’t have an account?{" "}
				<TextButton
					text='Login'
					onClick={() => {
						navigate("/login");
					}}
				/>
			</span>
		</FormContainer>
	);
};

export default RegisterRider;
