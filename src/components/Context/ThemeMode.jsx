import react, { createContext, useEffect, useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';

export const ThemeModeContext = createContext();

const ThemeModeContextProvider = ({ children }) => {
    const [mode, setMode] = useState('light');
    const darkTheme = createTheme({
        palette: {
            mode: mode,
        },
    });
    useEffect(() => {
        const saveMode = localStorage.getItem('themeMode');
        if (saveMode) {
            setMode(saveMode);
        }
    }, [])

    useEffect(() => {
        localStorage.setItem('themeMode', mode);
    }, [mode]);
    return (
        <ThemeModeContext.Provider value={{ mode, setMode }}>
            <ThemeProvider theme={darkTheme}>
                {children}
            </ThemeProvider>
        </ThemeModeContext.Provider>
    );
}

export default ThemeModeContextProvider;