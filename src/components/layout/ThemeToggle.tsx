import {Moon, Sun} from "lucide-react";
import { useTheme } from "../../hooks/useTheme";    

export default function ThemeToggle() {
    const {theme, toggleTheme} = useTheme();

    return (
        <button
            onClick={toggleTheme}
            aria-label={`Switch To ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title="Toggle Theme"
            className="rounded-full h-[45px] w-[45px] border flex items-center justify-center border-gray-300 text-gray-700 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white "
        >
            {theme === "light" ? (<Moon size={20} />) : (<Sun size={20} />)}
        </button>
    );
}