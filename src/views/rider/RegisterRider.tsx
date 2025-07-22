import {
	CallIcon,
	CarIcon,
	EmailIcon,
	EyeCloseIcon,
	EyeIcon,
	LocationIcon,
	LogoIcon,
	PasswordIcon,
	UserIcon,
} from "~/assets/svg";
import {
	CustomInputField,
	FooterText,
	FormContainer,
	PrimaryButton,
	TextButton,
} from "~/components";
import { useRiderRegistration } from "~/hooks";

const RegisterRider = () => {
	const {
		handleChange,
		handleLogin,
		loading,
		riderData,
		setRiderData,
		setShowPassword,
		showPassword,
		navigate,
	} = useRiderRegistration();

	return (
		<div className='flex flex-col md:bg-white  min-h-screen items-center justify-center md:pt-[100px] pt-[60px] pb-[30px] md:px-5 px-0'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			<FormContainer className='mb-[50px] mt-[50px] md:mt-[70px] gap-10 md:max-w-[960px] w-full'>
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
					onSubmit={handleLogin}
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
							onChange={handleChange(setRiderData)}
							disabled={loading}
						/>

						<CustomInputField
							name='vehicle_number'
							preIcon={CarIcon}
							label='Vehicle Number'
							placeholder='Enter your vehicle number'
							required
							value={riderData.vehicle_number || ""}
							onChange={handleChange(setRiderData)}
							disabled={loading}
							type='number'
						/>
						<CustomInputField
							name='vehicle_type'
							preIcon={CarIcon}
							label='Vehicle Type'
							placeholder='Enter your vehicle type'
							required
							value={riderData.vehicle_type || ""}
							onChange={handleChange(setRiderData)}
							disabled={loading}
						/>

						<CustomInputField
							name='address'
							preIcon={LocationIcon}
							label='Address'
							placeholder='Enter your address'
							required
							value={riderData.address || ""}
							onChange={handleChange(setRiderData)}
							disabled={loading}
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
							onChange={handleChange(setRiderData)}
							disabled={loading}
						/>

						<CustomInputField
							name='phone'
							preIcon={CallIcon}
							label='Phone'
							placeholder='Enter your phone'
							required
							value={riderData.phone || ""}
							onChange={handleChange(setRiderData)}
							disabled={loading}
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
							onChange={handleChange(setRiderData)}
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
							value={riderData.confrim_password || ""}
							onChange={handleChange(setRiderData)}
							disabled={loading}
						/>
					</div>
				</form>

				<PrimaryButton
					text='Register'
					type='submit'
					isLoading={loading}
					form='registerRider'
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

export default RegisterRider;
