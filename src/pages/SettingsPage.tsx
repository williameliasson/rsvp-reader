import { useContext } from "react"
import { ConfigContext } from "../ConfigContext"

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
        <label htmlFor="wpm">WPM: </label>
        <input onChange={handleChange} name="wpm" type="text" value={config.wpm} />
        <br />

    </div>
  )
}

export default SettingsPage