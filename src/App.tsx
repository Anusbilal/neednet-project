import { RouterProvider } from "react-router";
import { router } from "~/routes/router";
import { Toaster } from "react-hot-toast";

function App() {
	return (
		<>
			<RouterProvider router={router} />
			<Toaster
				toastOptions={{
					duration: 3000,
					style: {
						width: "fit-content",
						maxWidth: "100vw",
					},
				}}
			/>
		</>
	);
}

export default App;
