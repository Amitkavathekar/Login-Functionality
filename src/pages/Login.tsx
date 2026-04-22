import { useState } from "react"
import { getUsers, setCurrentUser } from "../utils/auth"
import { useNavigate, Link } from "react-router-dom"
import { Button } from "../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const LoginFunctinality = () => {
    const users = getUsers()
    const user = users.find((e) => e.email === email && e.password === password)

    if (!user) {
      alert("Invalid credentials")
      return
    }

    setCurrentUser(user)
    alert("Login successful")

    navigate("/dashboard")
  }

  return (
    <div className="flex h-screen items-center justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login</CardDescription>

          <Link
            to="/register"
            className="mt-2 text-sm text-blue-500 hover:underline"
          >
            Don't have an account? register
          </Link>
        </CardHeader>

        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label>Email</Label>
              <Input
                type="email"
                placeholder="m@example.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="grid gap-2">
              <div className="flex justify-between">
                <Label>Password</Label>

                <Link
                  to="/forgot"
                  className="text-sm text-blue-500 hover:underline"
                >
                  ForgotPassword?
                </Link>
              </div>

              <Input
                type="password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2">
          <Button className="w-full" onClick={LoginFunctinality}>
            Login
          </Button>

          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default Login
