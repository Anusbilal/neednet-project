import { RouterProvider } from "react-router";
import { router } from "~/routes/router";
import { Toaster } from "react-hot-toast";
import PageLoader from "./components/loaders/PageLoader";
import { Providers } from "./provider/Providers";

function App() {
	return (
		<Providers>
			<RouterProvider router={router} />
			<PageLoader />
			<Toaster
				toastOptions={{
					duration: 3000,
					style: {
						width: "fit-content",
						maxWidth: "100vw",
					},
				}}
			/>
		</Providers>
	);
}

export default App;
