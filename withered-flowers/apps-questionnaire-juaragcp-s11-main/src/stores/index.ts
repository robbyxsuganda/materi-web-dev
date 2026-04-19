import { TIMER_DURATION } from "@/constants";
import { persistentAtom, persistentMap } from "@nanostores/persistent";
import { atom, map } from "nanostores";

// Quiz Preparation
export const isReady = atom<boolean>(false);
export const isSecretCodeEnteredAndRight = atom<boolean>(false);

// The Quizzes
export const progress = atom(0);
export const errors = map<Record<string, string>>({});

// biome-ignore lint/suspicious/noExplicitAny: "Answer is variative, so it's hard to define the type"
export const persistAnswers = persistentMap<Record<string, any>>(
	"answers",
	{},
	{
		encode: (value) => JSON.stringify(value),
		decode: (value) => {
			try {
				return JSON.parse(value);
			} catch (_) {
				return value;
			}
		},
	},
);

// User Data
export const persistTimer = persistentAtom<string>(
	"timer",
	TIMER_DURATION.toString(),
);
export const persistUserId = persistentAtom<string>("user-id", "");
export const persistScore = persistentAtom<string>("score", "0");
