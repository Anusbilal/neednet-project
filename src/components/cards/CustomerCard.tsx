import { CustomerUserIcon, EditPencilIcon } from "~/assets/svg";
import PrimaryButton from "../buttons/PrimaryButton";
import type { TCustomer } from "~/types/customer.types";

type TProps = TCustomer & {
	onClick?: () => void;
};

const CustomerCard = ({ onClick, name, phone, email, address }: TProps) => {
	return (
		<div className='bg-white border flex justify-between border-border min-h-[173px] rounded-[8px] py-7 px-5 gap-[10px]'>
			<div className='flex gap-5'>
				<CustomerUserIcon className='shrink-0' />

				<div className='flex flex-col gap-2 text-sm font-normal max-w-[164px] '>
					<span className='font-semibold text-primary-400'>{name}</span>
					<span className='font-medium'>{phone}</span>
					<span className='font-medium'>{email}</span>
					<span className='font-medium'>{address}</span>
					<div
						className='flex items-center gap-2 cursor-pointer'
						onClick={onClick}
					>
						<EditPencilIcon className='shrink-0' />

						<span className='text-text-300 font-medium text-sm'>
							Edit Information
						</span>
					</div>

					<PrimaryButton
						text='Select'
						className='min-h-[32px] max-w-[100px] w-full flex-1 min-[400px]:hidden flex '
						onClick={onClick}
					/>
				</div>
			</div>

			<PrimaryButton
				text='Select'
				className='h-[32px] max-w-[100px] w-full flex-1 min-[400px]:flex hidden'
				onClick={onClick}
			/>
		</div>
	);
};

export default CustomerCard;
