import React from 'react'
import LetterBox from './LetterBox'

function WordBox() {
    const letterBoxesPerWordBox = 30
    let letterBoxes = [];
    {
        for (let i = 0; i < letterBoxesPerWordBox; i++){
            letterBoxes.push(<LetterBox letter='A'/>);
        }
    }
    
  return (
    <div className="wordbox">
        {letterBoxes}
    </div>
  )
}

export default WordBox