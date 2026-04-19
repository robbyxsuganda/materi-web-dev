import { useEffect } from "react";

export const usePreventCopy = () => {
	useEffect(() => {
		const preventDefault = (e: Event) => {
			e.preventDefault();
		};

		const preventKeyboardShortcuts = (e: KeyboardEvent) => {
			if (
				(e.ctrlKey || e.metaKey) &&
				(e.key === "c" || e.key === "C" || e.key === "u" || e.key === "U")
			) {
				e.preventDefault();
			}
		};

		// Event listeners
		document.addEventListener("contextmenu", preventDefault);
		document.addEventListener("copy", preventDefault);
		document.addEventListener("keydown", preventKeyboardShortcuts);

		// Cleanup
		return () => {
			document.removeEventListener("contextmenu", preventDefault);
			document.removeEventListener("copy", preventDefault);
			document.removeEventListener("keydown", preventKeyboardShortcuts);
		};
	}, []);
};
