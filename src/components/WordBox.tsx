import React, { useEffect, useState } from 'react'
import LetterBox from './LetterBox'

function WordBox() {
    const maxChars = 30; // move this to central place
    const [word, setWord] = useState("")
    const [displayedWord, setDisplayedWord] = useState("");

    useEffect(() => {
        let newDisplayWord = centerWord(word);
        console.log(newDisplayWord)
        setDisplayedWord(newDisplayWord)
    }, [word])

    useEffect(() => {
        setWord("Hey")
    }, [])

    const centerWord = (word: string) => {
        let emptyCharsBeforeWord = Math.ceil((maxChars-word.length)/2)
        let paddedWord = ' '.repeat(emptyCharsBeforeWord) + word;
        return paddedWord;
    }

    const handleWordChange = (event) => {
        setWord(event.target.value)
    }

    const letterBoxesPerWordBox = maxChars;
    let letterBoxes = [];
    {
        for (let i = 0; i < letterBoxesPerWordBox; i++){
            letterBoxes.push(<LetterBox key={i} letter={displayedWord.at(i)} />);
        }
    }
    
  return (
    <div>
        <div className="wordbox">
            {letterBoxes}
        </div>
        <input type="text" value={word} onChange={handleWordChange}/>
    </div>
  )
}

export default WordBox