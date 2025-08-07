import { forwardRef, useImperativeHandle, useRef } from "react";
import {
	BuildingIcon,
	DateIcon,
	DollarIcon,
	InfoIcon,
	ItemIcon,
	LocationIcon,
	LogoMobile,
	RestaurantIcon,
} from "~/assets/svg";
import type { TTask } from "~/types/tasks.types";
import { RiderTaskDetailsCard } from "..";
import { format } from "date-fns";

export type TProps = {
	taskData: Partial<TTask>;
};

export type PDFGeneratorHandle = {
	generatePDF: () => Promise<void>;
};

const ReceiptPdfGenerator = forwardRef<PDFGeneratorHandle, TProps>(
	({ taskData }, ref) => {
		const localRef = useRef<HTMLDivElement>(null);

		useImperativeHandle(ref, () => ({
			generatePDF: async () => {
				return import("html2pdf.js").then((html2pdf) => {
					if (!localRef.current) throw new Error("PDF element not found");

					const options = {
						filename: "Receipt.pdf",
						margin: 0,
						image: { type: "jpeg", quality: 0.98 },
						html2canvas: {
							scale: 2,
						},
						jsPDF: {
							unit: "px",
							format: [400, 1300],
							orientation: "portrait",
							hotfixes: ["px_scaling"],
							compress: true,
						},
					};

					html2pdf.default().set(options).from(localRef.current).save();
				});
			},
		}));

		return (
			<div style={{ display: "none" }}>
				<div className='px-4  w-full bg-white pt-10 pb-8 ' ref={localRef}>
					<div className='flex justify-center items-center w-full'>
						<LogoMobile />
					</div>

					<div className='flex flex-col gap-2 mt-7 mb-3'>
						<span className='text-2xl  font-semibold'>
							{taskData?.customer_name || "N/A"}
						</span>
						<span className='text-sm font-bold text-text-300 '>
							{taskData?.task_id || "N/A"}
						</span>
					</div>

					<div className='flex flex-col gap-1'>
						<RiderTaskDetailsCard
							label='Restaurant Name'
							text={taskData?.customer_name || "N/A"}
							preIcon={RestaurantIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>

						<RiderTaskDetailsCard
							label='Pickup Address'
							text={taskData.customer_address ?? "N/A"}
							preIcon={LocationIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>

						<RiderTaskDetailsCard
							label='Pickup Time'
							text={
								taskData?.pickup_time
									? format(taskData?.pickup_time, "MMM dd, yyyy hh:mm a")
									: "N/A"
							}
							preIcon={DateIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>
						<RiderTaskDetailsCard
							label='Items'
							text={String(taskData.items_count) || "0"}
							preIcon={ItemIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>

						<div className='w-[135px] bg-border h-px self-center my-1' />

						<RiderTaskDetailsCard
							label='Instruction'
							text={taskData.instruction || "N/A"}
							preIcon={InfoIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>
						<RiderTaskDetailsCard
							label='Drop-off Address'
							text={taskData.customer_address || "N/A"}
							preIcon={BuildingIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>

						<RiderTaskDetailsCard
							label='Drop-off Time'
							text={
								taskData?.dropoff_time
									? format(taskData?.dropoff_time, "MMM dd, yyyy hh:mm a")
									: "N/A"
							}
							preIcon={DateIcon}
							isRecipt
							className='mb-3'
							classNameText='mb-4'
						/>

						<div className='grid grid-cols-2  gap-2 '>
							<RiderTaskDetailsCard
								label='Price'
								text={String(taskData.price) || "0"}
								preIcon={DollarIcon}
								isRecipt
								className='mb-3'
								classNameText='mb-4'
							/>
							<RiderTaskDetailsCard
								label='Tip'
								text={String(taskData.tip) || "0"}
								className='mb-3'
								classNameText='mb-4'
							/>
						</div>

						<div className='flex items-center text-sm gap-3 mt-1 '>
							<span className='font-semibold'>Delivered to:</span>
							<span>{taskData.delivered_to || "N/A"}</span>
						</div>
					</div>
				</div>
			</div>
		);
	},
);

export default ReceiptPdfGenerator;
