import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { AuthShell } from "./AuthShell";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setNotice("Please enter a valid university email address.");
      return;
    }
    if (password.length < 6) {
      setNotice("Password must be at least 6 characters.");
      return;
    }
    navigate("/dashboard");
  };

  return (
    <AuthShell
      title="Sign in to Pora Shesh"
      subtitle="Use your verified university email to access your semester workspace."
      footer={
        <>
          New here?{" "}
          <Link
            to="/register"
            className="font-medium text-[#2f54eb] hover:underline dark:text-[#7c9aff]"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="University email"
          type="email"
          placeholder="student@university.edu"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setNotice("");
          }}
          required
        />

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="login-password"
              className="text-[13px] font-medium text-[#2b2f3a] dark:text-[#d0d5dd]"
            >
              Password
            </label>
            <button
              type="button"
              onClick={() => setNotice("Password reset endpoint will be added with authentication.")}
              className="text-[12px] text-[#636b78] hover:text-[#111318] dark:hover:text-white cursor-pointer"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setNotice("");
              }}
              required
              className="h-9.5 w-full rounded-lg border bg-white px-3 pr-10 text-[13.5px] text-[#111318] placeholder:text-[#98a0ae] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-[#eceef2]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7a8290] hover:text-[#111318] dark:hover:text-white cursor-pointer"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {notice && (
          <p className="rounded-lg border bg-[#f6f7f9] px-3 py-2 text-[12.5px] text-[#434956] dark:bg-[#14171c] dark:text-[#b5bcc7]">
            {notice}
          </p>
        )}

        <Button type="submit" size="lg" className="w-full">
          Sign in
        </Button>

        <p className="text-center text-[11.5px] text-[#8a92a0]">
          Preview mode: submits directly into the interactive workspace.
        </p>
      </form>
    </AuthShell>
  );
}
