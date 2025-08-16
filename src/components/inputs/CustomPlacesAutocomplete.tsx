import React, { useEffect, useRef, useState } from "react";
import { Loader } from "@googlemaps/js-api-loader";
import CustomInputField from "./CustomInputField";
import { useDebounce } from "~/hooks";
import { ScaleLoader } from "react-spinners";
import { CheckIcon } from "~/assets/svg";
import { COLORS } from "~/constant/color";
import { getCityName } from "~/helper/utils";

export type TSelectPlace = {
	address: string;
	lat: number;
	lng: number;
	city?: string;
	place_id: string;
};

type TProps = React.ComponentProps<"input"> & {
	className?: string;
	containerClassName?: string;
	preIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	postIcon?: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
	label?: string;
	errorMessage?: string;
	onPlaceSelect: (data: TSelectPlace) => void;
};

function GooglePlacesAutocomplete({
	className,
	preIcon: PreIcon,
	postIcon: PostIcon,
	label,
	containerClassName,
	errorMessage,
	name,
	onPlaceSelect,
	disabled,
	value,
	onChange,
	...props
}: TProps) {
	const [select, setSelect] =
		useState<google.maps.places.AutocompleteSuggestion>();

	const debounceSearch = useDebounce(value);
	const [suggestions, setSuggestions] = useState<
		google.maps.places.AutocompleteSuggestion[]
	>([]);
	const [isOpen, setIsOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const [loading, setLoading] = useState(false);
	const requestRef = useRef<google.maps.places.AutocompleteRequest>({
		input: "",
	});

	const requestIdRef = useRef(0);

	useEffect(() => {
		const loader = new Loader({
			apiKey: import.meta.env.VITE_GOOGLE_API_KEY,
			libraries: ["places"],
		});

		loader.importLibrary("places").then(() => {
			if (google?.maps?.places?.AutocompleteSessionToken) {
				refreshToken();
			} else {
				console.log("Google Maps Places API not loaded properly.");
			}
		});
	}, []);

	const refreshToken = () => {
		requestRef.current.sessionToken =
			new google.maps.places.AutocompleteSessionToken();
	};

	const fetchSuggestions = async (value: string) => {
		if (!value) {
			setSuggestions([]);
			setLoading(false);
			return;
		}

		requestRef.current.input = value;
		const currentRequestId = ++requestIdRef.current;

		try {
			const { suggestions: rawSuggestions } =
				await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(
					requestRef.current,
				);

			if (currentRequestId !== requestIdRef.current) return;

			setSuggestions(rawSuggestions);
		} catch (error) {
			console.error("Error fetching suggestions:", error);
		} finally {
			setLoading(false);
		}
	};

	const handleSelect = async (
		suggestion: google.maps.places.AutocompleteSuggestion,
	) => {
		try {
			const place = suggestion?.placePrediction?.toPlace();

			await place?.fetchFields({
				fields: ["formattedAddress", "location", "addressComponents"],
			});

			setSelect(suggestion);

			const city = getCityName(place?.addressComponents);

			const address = place?.formattedAddress;

			const data = {
				address: address ?? "",
				lat: place?.location?.lat() ?? 0,
				lng: place?.location?.lng() ?? 0,
				city: city,
				place_id: place?.id ?? "",
			};

			onPlaceSelect(data);
			setSuggestions([]);
			refreshToken();
		} catch (error) {
			console.log(error);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (debounceSearch) {
			fetchSuggestions(debounceSearch as string);
		}
	}, [debounceSearch]);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				isOpen &&
				containerRef.current &&
				!containerRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		};

		window.addEventListener("click", handleClickOutside);
		return () => window.removeEventListener("click", handleClickOutside);
	}, [isOpen]);

	return (
		<div className='w-full relative' ref={containerRef}>
			<CustomInputField
				label={label}
				{...props}
				preIcon={PreIcon}
				postIcon={PostIcon}
				containerClassName={containerClassName}
				className={className}
				errorMessage={errorMessage}
				name={name}
				value={value}
				onFocus={() => setIsOpen(true)}
				onChange={(e) => {
					setLoading(true);
					onChange?.(e);
				}}
				disabled={disabled}
				autoComplete='new-password'
			/>

			{!disabled && isOpen && (value as string)?.length > 0 && (
				<div className='absolute top-[105%] z-10 w-full max-h-[200px] overflow-y-auto rounded-[4px] border border-border bg-white p-2  flex flex-col gap-2'>
					{loading ? (
						<ScaleLoader color={COLORS.primary400} className='self-center' />
					) : suggestions && suggestions.length > 0 ? (
						suggestions.map((item, index) => (
							<button
								key={index}
								className='flex items-center justify-between gap-1 w-full cursor-pointer hover:bg-neutral-100 px-2 py-1 rounded'
								onClick={() => {
									setLoading(true);
									handleSelect(item);
								}}
								type='button'
							>
								<span className='text-sm text-start'>
									{item?.placePrediction?.text?.text}
								</span>

								{item?.placePrediction?.placeId ===
									select?.placePrediction?.placeId && (
									<CheckIcon className='self-start' />
								)}
							</button>
						))
					) : (
						<span className='text-sm text-center'>
							No options found for{" "}
							<span className='font-semibold'>“{value}”</span>
						</span>
					)}
				</div>
			)}
		</div>
	);
}
export default GooglePlacesAutocomplete;
