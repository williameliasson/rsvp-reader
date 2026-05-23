import React, { useContext, useEffect, useState } from 'react'
import WordBox from './WordBox'
import { ConfigContext } from '../ConfigContext';
import { InputContext } from '../InputContext';
import { DEFAULT_INPUT } from '../constants';

function RSVP() {
    const confContext = useContext(ConfigContext);
    if (!confContext) return;

    const inpContext = useContext(InputContext);
    if (!inpContext) return;

    const { config } = confContext;
    const { input, setInput } = inpContext;
    const [words, setWords] = useState<string[]>([])
    const [word, setWord] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    
    const wpmToMsPerWord = (wordsPerMinute: number) => {
        return (60/wordsPerMinute)*1000;
    }

    const handleInputChange: React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
        setInput(event.target.value)
    }

    const incrementSelectedIndex = () => {
        setSelectedIndex(prevIndex => {
        
            let wordsAmt = words.length;
        
            let nextIndex = (prevIndex + 1)
            if (nextIndex >= wordsAmt){
                nextIndex = 0;
            }
            return nextIndex;
        });
    };

    useEffect(() => {
        let newWords: string[] = []
        if (input != null && input != ""){
            newWords = input.split(/\s+/)
        }
            
        setWords(newWords) // split on any number of consecutive whitespace
    }, [input])

    useEffect(() => {
        const interval = setInterval(() => {
            incrementSelectedIndex()
        }, wpmToMsPerWord(config.wpm))
        return () => clearInterval(interval);
    }, [words])
    
    useEffect(() => {
        let selectedWord = words.at(selectedIndex) ?? "";
        setWord(selectedWord);
    }, [words, selectedIndex])

    const clearInput = () => {
        setInput("");
    }

    const setDefaultInput = () => {
        setInput(DEFAULT_INPUT);
    }
  return (
    <div className="rsvp-container">
        <div className="wordbox-container">
            <WordBox word={word}/>
        </div>
        <textarea value={input} onChange={handleInputChange}/>
        <div className="buttons">
            <button onClick={clearInput}>Clear input</button>
            <button onClick={setDefaultInput}>Show default</button>
        </div>
    </div>
  )
}

export default RSVP