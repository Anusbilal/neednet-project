import {
	EyeCloseIcon,
	EyeIcon,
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
import { useLogin } from "~/hooks";

const Login = () => {
	const {
		setShowPassword,
		showPassword,
		handleLogin,
		handleChange,
		setUserData,
		userData,
		loading,
		navigate,
	} = useLogin();

	return (
		<div className='flex flex-col md:bg-white min-h-screen items-center justify-center'>
			<LogoIcon className='w-[198px] md:w-[260.08px] h-[48px]' />

			<FormContainer className='mb-10 md:mb-[50px] mt-[60px] gap-10 md:max-w-[600px] w-full'>
				<div className='flex flex-col mb-0 md:mb-[10px] gap-3'>
					<span className='font-semibold md:text-[32px] text-[24px]  '>
						Login
					</span>
					<span className='font-normal text-sm '>Welcome to NeedNet.</span>
				</div>

				<form className='flex flex-col ' onSubmit={handleLogin}>
					<CustomInputField
						name='user_name'
						preIcon={UserIcon}
						label='Username'
						placeholder='Your username'
						containerClassName='mb-[30px]'
						required
						value={userData.user_name || ""}
						onChange={handleChange(setUserData)}
						disabled={loading}
					/>
					<CustomInputField
						name='password'
						type={showPassword ? "text" : "password"}
						preIcon={PasswordIcon}
						label='Password'
						placeholder='Your password'
						postIcon={showPassword ? EyeCloseIcon : EyeIcon}
						onViewPassword={() => setShowPassword(!showPassword)}
						containerClassName='mb-4'
						required
						value={userData.password || ""}
						onChange={handleChange(setUserData)}
						disabled={loading}
					/>

					<TextButton
						text='Forgot Password?'
						onClick={() => {}}
						className='mb-5  text-text-400 self-end'
						type='button'
					/>

					<PrimaryButton text='Login' type='submit' isLoading={loading} />
				</form>

				<span className='text-sm inline-flex gap-1 text-center self-center'>
					Don’t have an account?{" "}
					<TextButton
						text='Register'
						onClick={() => {
							navigate("/register-restaurant");
						}}
					/>
				</span>
			</FormContainer>

			<FooterText />
		</div>
	);
};

export default Login;
