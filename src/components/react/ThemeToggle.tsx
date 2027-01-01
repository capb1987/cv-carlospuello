import { useEffect } from "react";
import { LuMoon, LuSun } from "react-icons/lu";
import { hasStoredTheme, useThemeStore } from "@/stores/theme";

export default function ThemeToggle() {
	const isDark = useThemeStore((state) => state.isDark);
	const setIsDark = useThemeStore((state) => state.setIsDark);
	const toggleTheme = useThemeStore((state) => state.toggleTheme);

	useEffect(() => {
		const media = window.matchMedia("(prefers-color-scheme: light)");

		const handleChange = (event: MediaQueryListEvent) => {
			if (!hasStoredTheme()) {
				setIsDark(!event.matches, false);
			}
		};

		media.addEventListener("change", handleChange);
		return () => media.removeEventListener("change", handleChange);
	}, [setIsDark]);

	const isLight = !isDark;

	return (
		<button
			type="button"
			role="switch"
			aria-checked={isDark}
			aria-label="Modo oscuro"
			title={isDark ? "Modo oscuro activo" : "Modo claro activo"}
			onClick={toggleTheme}
			className="group relative inline-flex h-9 w-16 shrink-0 items-center rounded-full border border-btn bg-base-200/80 p-1 transition-colors hover:bg-base-300/70"
		>
			<span
				aria-hidden="true"
				className={`absolute left-1 top-1 grid size-7 place-items-center rounded-full bg-base-100 shadow-sm ring-1 ring-base-300/70 transition-transform duration-300 ease-out ${
					isLight ? "translate-x-0" : "translate-x-7"
				}`}
			>
				{isLight ? (
					<LuSun className="size-4 text-amber-400" />
				) : (
					<LuMoon className="size-4 text-brand-400" />
				)}
			</span>
			<span
				aria-hidden="true"
				className="flex w-full items-center justify-between px-1.5"
			>
				<LuSun
					className={`size-3.5 text-base-content transition-opacity ${
						isLight ? "opacity-0" : "opacity-40"
					}`}
				/>
				<LuMoon
					className={`size-3.5 text-base-content transition-opacity ${
						isLight ? "opacity-40" : "opacity-0"
					}`}
				/>
			</span>
		</button>
	);
}
