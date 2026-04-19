import { useState } from "react";
import { useGeminiStore } from "../stores";

const MainPageZustand = () => {
	const { jawabanDariAi, askAi } = useGeminiStore();
	const [pertanyaan, setPertanyaan] = useState("");

	const formOnSubmitHandler = async (event) => {
		event.preventDefault();
		await askAi(pertanyaan);
	};

	return (
		<div className="max-w-4xl mx-auto">
			<div className="text-center mb-8">
				<h1 className="text-3xl font-bold text-gray-800 mb-2">
					AI Assistant (Zustand)
				</h1>
				<p className="text-gray-600">
					Selama tokenmu cukup, aku akan menjawabmu!
				</p>
			</div>

			<form onSubmit={formOnSubmitHandler} className="mb-8">
				<div className="bg-white rounded-lg shadow-lg p-6">
					<div className="flex flex-col sm:flex-row gap-4">
						<input
							type="text"
							placeholder="Tanyain ke AI lah..."
							value={pertanyaan}
							onChange={(event) => setPertanyaan(event.target.value)}
							className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 text-gray-700 placeholder-gray-400"
						/>
						<button
							type="submit"
							className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							Send
						</button>
					</div>
				</div>
			</form>

			{jawabanDariAi && (
				<section className="bg-white rounded-lg shadow-lg p-6">
					<h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
						<svg
							className="w-5 h-5 mr-2 text-blue-600"
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<title>AI Response Icon</title>
							<path
								fillRule="evenodd"
								d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z"
								clipRule="evenodd"
							/>
						</svg>
						AI Response
					</h2>
					<div className="prose max-w-none text-gray-700 leading-relaxed whitespace-pre-wrap">
						{jawabanDariAi}
					</div>
				</section>
			)}
		</div>
	);
};

export default MainPageZustand;
