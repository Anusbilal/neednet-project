import { EyeCloseIcon, EyeIcon, PasswordIcon } from "~/assets/svg";
import { CustomInputField, FormContainer, PrimaryButton } from "~/components";
import useSetPassword from "./set-password.hook";

const SetPassword = () => {
	const {
		setShowPassword,
		showPassword,
		handleSetPassword,
		handleChange,
		setSetPasswordData,
		setPasswordData,
		loading,
		navigate,
	} = useSetPassword();

	return (
		<FormContainer
			className='gap-10 md:max-w-[500px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col  gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px]  '>
					Set Password
				</span>
				<span className='font-normal text-sm '>
					Set a new password for your account.
				</span>
			</div>

			<form
				className='flex flex-col gap-[30px] md:gap-10 '
				onSubmit={handleSetPassword}
			>
				<CustomInputField
					name='new_password'
					type={showPassword.newPassword ? "text" : "password"}
					preIcon={PasswordIcon}
					label='Your password'
					placeholder='Enter your password'
					postIcon={showPassword.newPassword ? EyeCloseIcon : EyeIcon}
					onViewPassword={() =>
						setShowPassword((prev) => ({
							...prev,
							newPassword: !prev.newPassword,
						}))
					}
					required
					value={setPasswordData.new_password || ""}
					onChange={handleChange(setSetPasswordData)}
					disabled={loading}
				/>
				<CustomInputField
					name='confirm_password'
					type={showPassword.confirmPassword ? "text" : "password"}
					preIcon={PasswordIcon}
					label='Confirm New Password'
					placeholder='Your password'
					postIcon={showPassword.confirmPassword ? EyeCloseIcon : EyeIcon}
					onViewPassword={() =>
						setShowPassword((prev) => ({
							...prev,
							confirmPassword: !prev.confirmPassword,
						}))
					}
					required
					value={setPasswordData.confirm_password || ""}
					onChange={handleChange(setSetPasswordData)}
					disabled={loading}
				/>

				<PrimaryButton
					text='Submit'
					type='submit'
					isLoading={loading}
					className='mt-[10px] md:mt-0'
				/>
			</form>
		</FormContainer>
	);
};

export default SetPassword;
