import { createContext, useState, type ReactNode } from "react";
import { DEFAULT_INPUT } from "./constants";

type InputContextType = {
    input: string,
    setInput: React.Dispatch<React.SetStateAction<string>>
}

export const InputContext = createContext<InputContextType | null>(null)

function InputContextProvider({ children }: {children: ReactNode}){
    const [input, setInput] = useState<string>(DEFAULT_INPUT)
    return (
        <InputContext.Provider value={{input, setInput}}>
            {children}
        </InputContext.Provider>
    )
}

export default InputContextProvider