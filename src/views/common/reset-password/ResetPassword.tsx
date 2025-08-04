import { EmailIcon } from "~/assets/svg";
import { CustomInputField, FormContainer, PrimaryButton } from "~/components";
import useResetPassword from "./reset-password.hook";

const ResetPassword = () => {
	const { handleSubmit, setEmail, email, navigate, fieldError, setFieldError } =
		useResetPassword();

	return (
		<FormContainer
			className='gap-10 md:max-w-[500px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col  gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px]  '>
					Reset Password
				</span>
				<span className='font-normal text-sm '>
					We’ll send you a link on your registered email.
				</span>
			</div>

			<form className='flex flex-col gap-10 ' onSubmit={handleSubmit}>
				<CustomInputField
					name='email'
					type='email'
					preIcon={EmailIcon}
					label='Email'
					placeholder='Enter email'
					required
					value={email || ""}
					onChange={(e) => {
						setEmail(e.target.value);
						setFieldError(null);
					}}
					errorMessage={fieldError || ""}
				/>

				<PrimaryButton text='Submit' type='submit' />
			</form>
		</FormContainer>
	);
};

export default ResetPassword;
