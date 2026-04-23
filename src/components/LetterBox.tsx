
type LetterBoxProps = {
    letter: string,
}

function LetterBox({letter}: LetterBoxProps) {
  return (
    <div className="letterbox">
      {letter}
    </div>
  )
}

export default LetterBox