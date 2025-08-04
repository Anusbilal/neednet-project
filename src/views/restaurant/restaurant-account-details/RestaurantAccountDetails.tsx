import {
	EmailIcon,
	LocationIcon,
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
import useRestaurantAccountDetails from "./restaurant-account-details.hook";
import { signOut } from "firebase/auth";
import { auth } from "~/firebase";

const RestaurantAccountDetails = () => {
	const {
		handleChange,
		handleSubmit,
		handleSelectPlace,
		fieldErrors,
		restaurantData,
		navigate,
		isButtonDisabled,
	} = useRestaurantAccountDetails();

	return (
		<FormContainer
			className='gap-10 md:max-w-[960px] w-full'
			onClickClose={() => {
				navigate(-1);
			}}
		>
			<div className='flex flex-col gap-3'>
				<span className='font-semibold md:text-[32px] text-[24px]'>
					Account Details
				</span>
				<span className='font-normal text-sm '>
					Attract new customers and grow sales with NeedNet.
				</span>
			</div>

			<form
				className='grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-[30px]'
				onSubmit={handleSubmit}
				id='restaurantAccountDetails'
			>
				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='name'
						preIcon={RestaurantIcon}
						label='Restaurant Name'
						placeholder='Enter your restaurant name'
						required
						value={restaurantData.name || ""}
						onChange={handleChange}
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
				</div>

				<div className='w-px bg-border h-[173px] self-center hidden md:block' />

				<div className='flex flex-col gap-[30px] '>
					<CustomInputField
						name='contact_person'
						preIcon={UserIcon}
						label='Your Name'
						placeholder='Enter your full name'
						required
						value={restaurantData.contact_person || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.contact_person}
					/>

					<CustomInputField
						name='email'
						type='email'
						preIcon={EmailIcon}
						label='Email'
						placeholder='Enter your email address'
						required
						value={restaurantData.email || ""}
						onChange={handleChange}
						errorMessage={fieldErrors?.email}
					/>
				</div>
			</form>

			<PrimaryButton
				text='Update'
				type='submit'
				form='restaurantAccountDetails'
				disabled={isButtonDisabled}
			/>

			<span className='text-sm inline-flex gap-1 text-center self-center'>
				Are you looking to{" "}
				<TextButton
					text='change password?'
					onClick={() => {
						navigate("/restaurant/change-password");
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

export default RestaurantAccountDetails;
