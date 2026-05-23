import { useContext } from "react"
import { ConfigContext } from "../ConfigContext"
import { MAX_WPM, MIN_WPM } from "../constants";

function SettingsPage() {
  const context = useContext(ConfigContext);
  if (!context) return;

  const {config, setConfig} = context;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target;

    setConfig((prevConfig) => ({
      ...prevConfig,
      [name] : value
    })
    )
  }
  return (
    <div>
        <h1>Settings</h1>
        <label htmlFor="wpm">WPM </label>
        <input className="range-input" onChange={handleChange} name="wpm" type="range" min={MIN_WPM} max={MAX_WPM} value={config.wpm} />
        <span>{config.wpm}</span>
        <br />

    </div>
  )
}

export default SettingsPage