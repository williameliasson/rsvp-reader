import React, { useState } from 'react'
import WordBox from './WordBox'

function RSVP() {

    const [word, setWord] = useState("");
    const handleWordChange = (event) => {
        setWord(event.target.value)
    }
  return (
    <div>
        <div className="wordbox-container">
            <WordBox word={word}/>
        </div>
        <input type="text" value={word} onChange={handleWordChange}/>
    </div>
  )
}

export default RSVP