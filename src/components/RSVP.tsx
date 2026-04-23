import React, { useEffect, useState } from 'react'
import WordBox from './WordBox'

function RSVP() {
    const [wordsPerMinute] = useState(250); // should probably be moved into higher state, or some config-context
    const [inputText, setInputText] = useState("");
    const [words, setWords] = useState<string[]>([])
    const [word, setWord] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    
    const wpmToMsPerWord = (wordsPerMinute: number) => {
        return (60/wordsPerMinute)*1000;
    }

    const handleInputTextChange: React.ChangeEventHandler<HTMLTextAreaElement> = (event) => {
        setInputText(event.target.value)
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
        if (inputText != null && inputText != ""){
            newWords = inputText.split(/\s+/)
        }
            
        setWords(newWords) // split on any number of consecutive whitespace
    }, [inputText])

    useEffect(() => {
        const interval = setInterval(() => {
            incrementSelectedIndex()
        }, wpmToMsPerWord(wordsPerMinute))
        return () => clearInterval(interval);
    }, [words])
    
    useEffect(() => {
        let selectedWord = words.at(selectedIndex) ?? "";
        setWord(selectedWord);
    }, [words, selectedIndex])

  return (
    <div className="rsvp-container">
        <div className="wordbox-container">
            <WordBox word={word}/>
        </div>
        <textarea value={inputText} onChange={handleInputTextChange}/>
    </div>
  )
}

export default RSVP