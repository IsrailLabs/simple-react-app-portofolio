import { createContext,
    useEffect,
    useState,
    type ReactNode
 } from "react";

type Theme =  "light" | "dark";
type ThemeContextType = {
    theme : Theme,
    toggleTheme : () => void
}
type ThemeProviderProps = {
    children : ReactNode
}

export const ThemeContext = createContext<ThemeContextType|undefined>(undefined);
export function ThemeProvider({children}:ThemeProviderProps){
    const [theme, setTheme] = useState<Theme>(()=>{
        const savedTheme = localStorage.getItem('portofolio-theme');
        return savedTheme === 'dark' ? 'dark' : 'light';
    });

    const toggleTheme = ()=>{
        setTheme((current) => current === "light" ? "dark" : "light");
    }

    useEffect(()=>{
        document.documentElement.classList.toggle("dark",theme === "dark");
        localStorage.setItem("portofolio-theme",theme);
    },[theme]);
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    );
}
