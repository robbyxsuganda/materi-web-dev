import { useEffect, useState } from "react";

const LastPage = () => {
	const [inputTitle, setInputTitle] = useState("");

	useEffect(
		// Callback
		() => {
			// Fungsi pasti terjadinya
			// "addEventListener" -> addEffect -> mount Effect (onMount)
			document.title = inputTitle;

			// "removeEventListener" -> removeEffect

			// unmounting effect -> (onUnmount)
			// return {};
		},
		// Deps List
		[inputTitle],
	);

	return (
		<main className="w-full min-h-screen flex flex-col gap-4 items-center justify-center">
			<h1 className="text-3xl">Last Page</h1>
			<div className="flex flex-col gap-4">
				<input
					type="text"
					placeholder="Change Title"
					className="bg-neutral-100 px-4 py-2 rounded"
					value={inputTitle}
					onChange={(event) => {
						setInputTitle(event.target.value);
					}}
				/>
				{/* Button ini tidak terpakai */}
				{/* <button
					type="button"
					className="bg-zinc-100 hover:bg-zinc-200 hover:text-zinc-700/20 transition-all duration-300 px-4 py-2 rounded-full"
				>
					Change the Title Now
				</button> */}
			</div>
		</main>
	);
};

export default LastPage;
