import { useState } from "react";
import { useNavigate } from "react-router";

const useResetPassword = () => {
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();
	const [email, setEmail] = useState("");

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);
		setTimeout(() => {
			setLoading(false);
			navigate("/set-password");
		}, 4000);

		console.log({ email });
	};

	return {
		handleSubmit,
		setEmail,
		email,
		loading,
		navigate,
	};
};
export default useResetPassword;
