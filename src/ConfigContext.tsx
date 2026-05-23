import { createContext, useState, type ReactNode } from "react";
import { DEFAULT_WPM } from "./constants";

export type Config = {
    wpm: number
}

type ConfigContextType = {
    config: Config,
    setConfig: React.Dispatch<React.SetStateAction<Config>>
}

export const ConfigContext = createContext<ConfigContextType | null>(null);

function ConfigContextProvider({ children }: {children: ReactNode}){
    const [config, setConfig] = useState<Config>({
        wpm: DEFAULT_WPM
    })
    return (
        <ConfigContext.Provider value={{ config, setConfig }}>
            {children}
        </ConfigContext.Provider>
    )
}

export default ConfigContextProvider