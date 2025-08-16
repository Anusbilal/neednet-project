import { useEffect, useState } from "react";
import { differenceInSeconds, addMinutes } from "date-fns";
import { cn } from "~/helper/utils";

type TProps = {
	date: string;
	className?: string;
	isRider?: boolean;
};

const ExpiryTimer = ({ date, className, isRider }: TProps) => {
	const [remaining, setRemaining] = useState(0);

	useEffect(() => {
		const expiryTime = addMinutes(new Date(date), 5);

		const update = () => {
			const now = new Date();
			const secondsLeft = Math.max(differenceInSeconds(expiryTime, now), 0);
			setRemaining(secondsLeft);
		};

		update();

		const interval = setInterval(update, 1000);
		return () => clearInterval(interval);
	}, [date]);

	if (isRider) {
		if (remaining > 60) return null;

		if (remaining <= 0) return null;

		return (
			<span>
				Expiring in{" "}
				<span className={cn("font-semibold text-danger-400", className)}>
					1m
				</span>
			</span>
		);
	}

	// Normal mode
	const minutes = Math.floor(remaining / 60);
	const seconds = remaining % 60;

	if (remaining <= 0) return null;

	return (
		<span
			className={cn(
				"font-semibold",
				minutes > 0 ? "" : "text-danger-400",
				className,
			)}
		>
			{minutes > 0
				? `${minutes}m ${seconds.toString().padStart(2, "0")}s`
				: `${seconds.toString().padStart(2, "0")}s`}
		</span>
	);
};

export default ExpiryTimer;
