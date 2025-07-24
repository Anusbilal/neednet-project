import { cn } from "~/helper/utils";

type TProps = React.ComponentProps<"button"> & {
	icon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	iconClassName?: string;
	className?: string;
	text: string;
};

const TextButton = ({
	icon: Icon,
	iconClassName,
	text,
	className,
	...props
}: TProps) => {
	return (
		<button
			className={cn(
				"flex md:items-center  cursor-pointer gap-2 font-semibold text-sm focus-visible:outline-none text-primary-400",
				className,
			)}
			{...props}
		>
			<span>{text}</span>

			{Icon && <Icon className={cn("size-5 ", iconClassName)} />}
		</button>
	);
};

export default TextButton;
