import { produce } from "immer";
import { create } from "zustand";
import { tanyaGemini } from "../services/gemini";

const useGeminiStore = create((set) => ({
	// state
	jawabanDariAi: undefined,

	// action
	askAi: async (pertanyaanUntukAi) => {
		const response = await tanyaGemini(pertanyaanUntukAi);

		set(
			produce((state) => {
				state.jawabanDariAi = response;
			}),
		);
	},
}));

export { useGeminiStore };
