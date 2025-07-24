import { useNavigate } from "react-router";

const useRiderHome = () => {
	const navigate = useNavigate();

	return {
		navigate,
	};
};
export default useRiderHome;
