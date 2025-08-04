import { useEffect, useRef, useState } from "react";
import type { PDFGeneratorHandle } from "~/components/pdfs/ReceiptPdfGenerator";
import type { TTask } from "~/types/tasks.types";
import useLoading from "./useLoading";

const useRecieptPdf = () => {
	const [pdfTask, setPdfTask] = useState<Partial<TTask> | null>(null);
	const pdfRef = useRef<PDFGeneratorHandle>(null);
	const [loadingPdf, setLoadingPdf] = useState(false);
	const { startPageLoading, stopPageLoading } = useLoading();

	const handlePrint = (task: Partial<TTask>) => {
		setLoadingPdf(true);

		setPdfTask(task);
	};

	useEffect(() => {
		if (pdfTask && pdfRef.current) {
			pdfRef.current.generatePDF().finally(() => {
				setPdfTask(null);
				setLoadingPdf(false);
			});
		}
	}, [pdfTask]);

	if (loadingPdf) {
		startPageLoading();
	} else {
		stopPageLoading();
	}
	return {
		handlePrint,
		pdfRef,
		pdfTask,
	};
};
export default useRecieptPdf;
