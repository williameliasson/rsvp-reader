import React from 'react'

type LetterBoxProps = {
    letter: string,
}

function LetterBox({letter}: LetterBoxProps) {
  return (
    <div className="letterbox">
        <p className="letter">
            {letter}
        </p>
    </div>
  )
}

export default LetterBox