import { useEffect, useState } from 'react'
import LetterBox from './LetterBox'
import { MAX_CHARS } from '../constants';

type WordBoxProps = {
    word: string
}

function WordBox({word}: WordBoxProps) {
    // word = word.slice(0, MAX_CHARS);
    const [displayedWord, setDisplayedWord] = useState("");

    useEffect(() => {
        let newDisplayWord = centerWord(word);
        setDisplayedWord(newDisplayWord)
    }, [word])

    const centerWord = (word: string) => {
        if (word == null){
            word = "";
        }
        let emptyCharsBeforeWord = Math.ceil((MAX_CHARS-word.length)/2)
        let paddedWord = ' '.repeat(emptyCharsBeforeWord) + word;
        return paddedWord;
    }

    let letterBoxes = [];
    {
        for (let i = 0; i < MAX_CHARS; i++){
            letterBoxes.push(<LetterBox key={i} letter={displayedWord.at(i) ?? ""} />);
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