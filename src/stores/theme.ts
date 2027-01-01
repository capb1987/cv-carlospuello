import { create } from "zustand";

const STORAGE_KEY = "capb-theme";

const DARK_THEME = "capb";
const LIGHT_THEME = "capb-light";

const getInitialIsDark = (): boolean => {
	if (typeof document === "undefined") return true;

	const domTheme = document.documentElement.dataset.theme;
	if (domTheme === LIGHT_THEME) return false;
	if (domTheme === DARK_THEME) return true;

	if (typeof window !== "undefined") {
		try {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (stored === LIGHT_THEME) return false;
			if (stored === DARK_THEME) return true;
		} catch {}

		return !window.matchMedia("(prefers-color-scheme: light)").matches;
	}

	return true;
};

const applyTheme = (isDark: boolean, persist: boolean) => {
	document.documentElement.dataset.theme = isDark ? DARK_THEME : LIGHT_THEME;
	document.documentElement.style.colorScheme = isDark ? "dark" : "light";

	if (persist) {
		try {
			localStorage.setItem(STORAGE_KEY, isDark ? DARK_THEME : LIGHT_THEME);
		} catch {}
	}

	const meta = document.querySelector('meta[name="theme-color"]');
	if (meta) {
		meta.setAttribute("content", isDark ? "#04060d" : "#f7f9fc");
	}
};

const hasStoredTheme = (): boolean => {
	if (typeof window === "undefined") return false;

	try {
		const stored = localStorage.getItem(STORAGE_KEY);
		return stored === DARK_THEME || stored === LIGHT_THEME;
	} catch {
		return false;
	}
};

interface ThemeState {
	isDark: boolean;
	setIsDark: (isDark: boolean, persist?: boolean) => void;
	toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
	isDark: getInitialIsDark(),
	setIsDark: (isDark, persist = true) => {
		applyTheme(isDark, persist);
		set({ isDark });
	},
	toggleTheme: () => get().setIsDark(!get().isDark),
}));

export { hasStoredTheme };
