import {
	EmailIcon,
	EyeCloseIcon,
	EyeIcon,
	LocationIcon,
	LogoIcon,
	PasswordIcon,
	RestaurantIcon,
	UserIcon,
} from "~/assets/svg";
import {
	CustomInputField,
	FooterText,
	FormContainer,
	PrimaryButton,
	TextButton,
} from "~/components";
import { useRestaurantRegistration } from "~/hooks";

const RegisterRestaurant = () => {
	const {
		handleChange,
		handleLogin,
		loading,
		restaurantData,
		setRestaurantData,
		setShowPassword,
		showPassword,
		navigate,
	} = useRestaurantRegistration();

	return (
		<div className='flex flex-col md:bg-white  min-h-screen items-center justify-center md:pt-[100px] pt-[60px] pb-[30px] md:px-5 px-0'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			<FormContainer className=' mb-10 md:mb-[50px] mt-[50px] md:mt-[122.5px] gap-10 md:max-w-[960px] w-full'>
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
					onSubmit={handleLogin}
					id='registerRestaurant'
				>
					<div className='flex flex-col gap-[30px] '>
						<CustomInputField
							name='restaurant_name'
							preIcon={RestaurantIcon}
							label='Restaurant Name'
							placeholder='Enter your restaurant name'
							required
							value={restaurantData.restaurant_name || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
						/>

						<CustomInputField
							name='address'
							preIcon={LocationIcon}
							label='Restaurant Address'
							placeholder='Enter your restaurant address'
							required
							value={restaurantData.address || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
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
							value={restaurantData.password || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
						/>
					</div>

					<div className='w-px bg-border h-[173px] self-center hidden md:block' />

					<div className='flex flex-col gap-[30px] '>
						<CustomInputField
							name='name'
							preIcon={UserIcon}
							label='Your Name'
							placeholder='Enter your full name'
							required
							value={restaurantData.name || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
						/>

						<CustomInputField
							name='email'
							type='email'
							preIcon={EmailIcon}
							label='Email'
							placeholder='Enter your email address'
							required
							value={restaurantData.email || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
						/>

						<CustomInputField
							name='confrim_password'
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
							value={restaurantData.confrim_password || ""}
							onChange={handleChange(setRestaurantData)}
							disabled={loading}
						/>
					</div>
				</form>

				<PrimaryButton
					text='Register'
					type='submit'
					isLoading={loading}
					form='registerRestaurant'
				/>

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

			<FooterText />
		</div>
	);
};

export default RegisterRestaurant;
