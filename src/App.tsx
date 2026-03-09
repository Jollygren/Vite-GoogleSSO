import { createTheme, MantineProvider, MantineThemeProvider, type CSSVariablesResolver } from "@mantine/core"
import "@mantine/core/styles.css"
import { Route, Routes } from "react-router-dom"
import HomePage from "./pages/Home"
import LoginPage from "./pages/LoginPage"
import { GoogleOAuthProvider } from "@react-oauth/google"

const theme = createTheme({})

const resolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {},
  dark: {},
})
function App() {
  return (
    // Make sure to provide the client ID that you got from Google
    <GoogleOAuthProvider clientId="1030009161031-eor4qjv2q3mnjp0bnugu2phsrjeahcvn.apps.googleusercontent.com">
      <MantineThemeProvider theme={theme}>
        <MantineProvider theme={theme} defaultColorScheme="auto" cssVariablesResolver={resolver}>
          <Routes>

              <Route path="/" element={<LoginPage />} />
              <Route path="/HomePage" element={<HomePage />} />
          </Routes>
        </MantineProvider>
      </MantineThemeProvider>
    </GoogleOAuthProvider>
  )
}
export default App

