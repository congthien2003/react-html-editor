import reactLogo from "./assets/react.svg";
import "./App.css";
import EmailEditorPage from "./components/EmailEditorPage";

function App() {
	return (
		<>
			<div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-100">
				<div>
					<a href="https://react.dev" target="_blank">
						<img
							src={reactLogo}
							className="logo react"
							alt="React logo"
						/>
					</a>
				</div>
				<h1 className="font-bold text-xl">React Demo Template Email</h1>

				<div className="w-full">
					<EmailEditorPage />
				</div>
			</div>
		</>
	);
}

export default App;
