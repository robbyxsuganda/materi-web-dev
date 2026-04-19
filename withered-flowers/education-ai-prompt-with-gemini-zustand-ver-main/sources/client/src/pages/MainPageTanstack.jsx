import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { tanyaGemini } from "../services/gemini";

const MainPageTanstack = () => {
	const [pertanyaan, setPertanyaan] = useState("");
	const [jalaninFungsi, setJalaninFungsi] = useState(false);

	const {
		data: jawabanDariAi,
		isLoading,
		isError,
		error,
	} = useQuery({
		queryKey: ["gemini-response"],
		queryFn: () => tanyaGemini(pertanyaan),
		enabled: jalaninFungsi && pertanyaan.trim() !== "",
	});

	// Reset jalaninFungsi after query completes (success or error)
	useEffect(() => {
		if (!isLoading && jalaninFungsi) {
			setJalaninFungsi(false);
		}
	}, [isLoading, jalaninFungsi]);

	const formOnSubmitHandler = async (event) => {
		event.preventDefault();
		if (pertanyaan.trim()) {
			setJalaninFungsi(true);
		}
	};

	return (
		<div className="max-w-4xl mx-auto">
			<div className="text-center mb-8">
				<h1 className="text-3xl font-bold text-gray-800 mb-2">
					AI Assistant (Tanstack)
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
							disabled={isLoading}
						/>
						<button
							type="submit"
							disabled={isLoading || !pertanyaan.trim()}
							className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{isLoading ? "Loading..." : "Send"}
						</button>
					</div>
				</div>
			</form>

			{isError && (
				<section className="bg-red-50 border border-red-200 rounded-lg shadow-lg p-6 mb-8">
					<h2 className="text-xl font-semibold text-red-800 mb-4 flex items-center">
						<svg
							className="w-5 h-5 mr-2 text-red-600"
							fill="currentColor"
							viewBox="0 0 20 20"
						>
							<title>Error Icon</title>
							<path
								fillRule="evenodd"
								d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
								clipRule="evenodd"
							/>
						</svg>
						Error
					</h2>
					<div className="text-red-700">
						{error?.message || "Ada terjadi error nih..."}
					</div>
				</section>
			)}

			{isLoading && (
				<section className="bg-blue-50 border border-blue-200 rounded-lg shadow-lg p-6 mb-8">
					<h2 className="text-xl font-semibold text-blue-800 mb-4 flex items-center">
						<svg
							className="w-5 h-5 mr-2 text-blue-600 animate-spin"
							fill="none"
							viewBox="0 0 24 24"
						>
							<title>Loading Icon</title>
							<circle
								className="opacity-25"
								cx="12"
								cy="12"
								r="10"
								stroke="currentColor"
								strokeWidth="4"
							/>
							<path
								className="opacity-75"
								fill="currentColor"
								d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
							/>
						</svg>
						AI sedang mencoba untuk berpikir ...
					</h2>
					<div className="text-blue-700">Tunggu bentar yah ...</div>
				</section>
			)}

			{jawabanDariAi && !isLoading && (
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

export default MainPageTanstack;
