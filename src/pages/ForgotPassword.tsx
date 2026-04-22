import { useState } from "react"
import { getUsers, setUsers } from "../utils/auth"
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

function ForgotPassword() {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")

  const ResetFuntinality = () => {
    const users = getUsers()
    const existUser = users.find((e) => e.email === email)

    if (!existUser) {
      alert("User not found")
      return
    }

    const updatedUsers = [...users]
    updatedUsers.forEach((e) => {
      if (e.email === email) {
        e.password = newPassword
      }
    })
    setUsers(updatedUsers)
    alert("Password updated successful")
    navigate("/login")
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gray-50">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>Enter your email and new password</CardDescription>

          <Link
            to="/login"
            className="mt-2 text-sm text-blue-500 hover:underline"
          >
            Back to Login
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
              <Label>New Password</Label>
              <Input
                type="password"
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2">
          <Button className="w-full" onClick={ResetFuntinality}>
            Reset Password
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default ForgotPassword
