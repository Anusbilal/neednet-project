import {
	EmailIcon,
	EyeCloseIcon,
	EyeIcon,
	LocationIcon,
	PasswordIcon,
	RestaurantIcon,
	UserIcon,
} from "~/assets/svg";
import {
	CustomInputField,
	CustomPlacesAutocomplete,
	FormContainer,
	PrimaryButton,
	TextButton,
} from "~/components";
import useRestaurantRegistration from "./restaurant-registration.hook";

const RegisterRestaurant = () => {
	const {
		handleChange,
		handleSubmit,
		restaurantData,
		setShowPassword,
		showPassword,
		navigate,
		fieldErrors,
		handleSelectPlace,
	} = useRestaurantRegistration();

	return (
		<FormContainer className='gap-10 md:max-w-[960px] w-full'>
			<div className='flex flex-col gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px] '>
					Register Restaurant
				</span>
				<span className='font-normal text-sm '>
					Attract new customers and grow sales with NeedNet.
				</span>
			</div>

			<form
				className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-[30px]'
				onSubmit={handleSubmit}
				id='registerRestaurant'
			>
				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='name'
						preIcon={RestaurantIcon}
						label='Restaurant Name'
						placeholder='Enter your restaurant name'
						value={restaurantData.name || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.name}
					/>

					<CustomPlacesAutocomplete
						label='Restaurant Address'
						placeholder='Enter your restaurant address'
						required
						errorMessage={fieldErrors?.address}
						preIcon={LocationIcon}
						onPlaceSelect={handleSelectPlace}
						value={restaurantData.address || ""}
						onChange={handleChange}
						name='address'
					/>

					<CustomInputField
						name='email'
						type='email'
						preIcon={EmailIcon}
						label='Email'
						placeholder='Enter your email address'
						value={restaurantData.email || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.email}
					/>
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='contact_person'
						preIcon={UserIcon}
						label='Your Name'
						placeholder='Enter your full name'
						value={restaurantData.contact_person || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.contact_person}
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
						value={restaurantData.password || ""}
						onChange={handleChange}
						required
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
						value={restaurantData.confirm_password || ""}
						onChange={handleChange}
						required
						errorMessage={fieldErrors?.confirm_password}
					/>
				</div>
			</form>

			<PrimaryButton text='Register' type='submit' form='registerRestaurant' />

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

export default RegisterRestaurant;
