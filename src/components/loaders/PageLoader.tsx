import { useQuery } from "@tanstack/react-query";
import { ScaleLoader } from "react-spinners";
import { LogoIcon } from "~/assets/svg";
import { COLORS } from "~/constant/color";

const PageLoader = () => {
	const { data: loading } = useQuery({
		queryKey: ["pageLoading"],
		initialData: false,
		queryFn: () => false,
	});

	if (!loading) return null;

	return (
		<div className='fixed inset-0 z-50 flex items-center justify-center min-w-full min-h-full '>
			<div className='absolute inset-0 bg-black/40 backdrop-blur-sm' />
			<div className='z-10 flex flex-col items-center gap-4'>
				<LogoIcon />
				<ScaleLoader color={COLORS.primary400} />
			</div>
		</div>
	);
};

export default PageLoader;
