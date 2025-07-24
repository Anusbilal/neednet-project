import { EyeCloseIcon, EyeIcon, PasswordIcon } from "~/assets/svg";
import { CustomInputField, FormContainer, PrimaryButton } from "~/components";
import useChangePassword from "./change-password.hook";

const ChangePassword = () => {
	const {
		setShowPassword,
		showPassword,
		handleChangePassword,
		handleChange,
		setChangePasswordData,
		changePasswordData,
		loading,
		navigate,
	} = useChangePassword();

	return (
		<FormContainer
			className='gap-10 md:max-w-[500px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col  gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px]  '>
					Change Password
				</span>
				<span className='font-normal text-sm '>
					You need to provide your existing password.
				</span>
			</div>

			<form
				className='flex flex-col gap-[30px] md:gap-10 '
				onSubmit={handleChangePassword}
			>
				<CustomInputField
					name='password'
					type={showPassword.password ? "text" : "password"}
					preIcon={PasswordIcon}
					label='Current Password'
					placeholder='Your current password'
					postIcon={showPassword.password ? EyeCloseIcon : EyeIcon}
					onViewPassword={() =>
						setShowPassword((prev) => ({
							...prev,
							password: !prev.password,
						}))
					}
					required
					value={changePasswordData.password || ""}
					onChange={handleChange(setChangePasswordData)}
					disabled={loading}
				/>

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
					value={changePasswordData.new_password || ""}
					onChange={handleChange(setChangePasswordData)}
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
					value={changePasswordData.confirm_password || ""}
					onChange={handleChange(setChangePasswordData)}
					disabled={loading}
				/>

				<PrimaryButton
					text='Change'
					type='submit'
					isLoading={loading}
					className='mt-[10px] md:mt-0'
				/>
			</form>
		</FormContainer>
	);
};

export default ChangePassword;
