import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

const useRiderTaskDetails = () => {
	const navigate = useNavigate();
	const [image, setImage] = useState<File>();
	const { state } = useLocation();

	return {
		navigate,
		setImage,
		image,
		state,
	};
};
export default useRiderTaskDetails;
