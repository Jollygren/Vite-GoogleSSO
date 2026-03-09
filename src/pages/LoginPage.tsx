import { Center, Container, Group, Paper, Text, type PaperProps } from "@mantine/core"
import { GoogleLogin } from "@react-oauth/google"
import { jwtDecode } from "jwt-decode"

import { useNavigate } from "react-router-dom"

export default function LoginPage(props: PaperProps) {
  const navigate = useNavigate()

  const handleSuccess = (credentialResponse: any) => {
    const token = credentialResponse.credential
    const user = jwtDecode(token as string)

    // here we are saving user info, if we want, we can use it in our home page
    localStorage.setItem("user", JSON.stringify(user))
    // Redirect to home page
    navigate("/HomePage")
  }
  return (
    <Container size="xs">
      <Paper p="lg" {...props}>
        <Center mt="md">
          <Text size="sm" c="dimmed">
            Login with
          </Text>
        </Center>
        <Group grow mt="lg">
          <GoogleLogin onSuccess={handleSuccess} onError={() => console.log("Login Failed")} />
        </Group>
      </Paper>
    </Container>
  )
}
