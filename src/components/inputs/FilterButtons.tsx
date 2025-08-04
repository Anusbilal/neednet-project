import { FILTER_MAPPING } from "~/constant/dummy.constant";
import { PrimaryButton } from "..";
import { cn } from "~/helper/utils";

type TProps = {
	selectedFilter: string;
	handleFilter: (filter: string) => void;
	data: string[];
};

const FilterButtons = ({ selectedFilter, handleFilter, data }: TProps) => {
	return (
		<>
			{data.map((filter) => (
				<PrimaryButton
					key={filter}
					text={FILTER_MAPPING[filter]}
					onClick={() => handleFilter(filter)}
					isLoading={false}
					className={cn(
						"py-[10px] px-4 h-7 md:h-10 max-w-fit md:min-w-[160px] text-xs border md:text-base rounded-[20px] w-auto transition duration-300",
						selectedFilter === filter
							? "bg-primary-400 hover:bg-primary-400/90  border-primary-400 text-white "
							: "bg-white text-text-300 border-border hover:border-primary-400  hover:bg-primary-400 hover:text-white",
					)}
				/>
			))}
		</>
	);
};

export default FilterButtons;
