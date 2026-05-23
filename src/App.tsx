import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import SettingsPage from "./pages/SettingsPage"
import NotFoundPage from "./pages/NotFoundPage"
import Navbar from "./components/Navbar"
import ConfigContextProvider from "./ConfigContext"
import InputContextProvider from "./InputContext"

function App() {

  return (
    <ConfigContextProvider >
      <InputContextProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/*" element={<NotFoundPage />} />
          </Routes>
          <Navbar />
        </BrowserRouter>
      </InputContextProvider>
    </ConfigContextProvider>
  )
}

export default App
