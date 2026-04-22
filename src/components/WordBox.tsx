import React, { useEffect, useState } from 'react'
import LetterBox from './LetterBox'

type WordBoxProps = {
    word: string
}

function WordBox({word}: WordBoxProps) {
    const maxChars = 30; // move this to central place
    const [displayedWord, setDisplayedWord] = useState("");

    useEffect(() => {
        let newDisplayWord = centerWord(word);
        // console.log(newDisplayWord)
        setDisplayedWord(newDisplayWord)
    }, [word])

    const centerWord = (word: string) => {
        if (word == null){
            word = "";
        }
        let emptyCharsBeforeWord = Math.ceil((maxChars-word.length)/2)
        let paddedWord = ' '.repeat(emptyCharsBeforeWord) + word;
        return paddedWord;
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
    </div>
  )
}

export default WordBox