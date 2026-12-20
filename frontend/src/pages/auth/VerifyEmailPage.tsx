import { useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthShell } from "./AuthShell";
import { Button } from "../../components/ui/Button";

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [resent, setResent] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = clean;
    setDigits(next);
    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, key: string) => {
    if (key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate("/profile-setup");
  };

  return (
    <AuthShell
      title="Check your university inbox"
      subtitle="Enter the 6-digit verification code we sent to confirm your email address."
      footer={
        <Link
          to="/login"
          className="font-medium text-[#2f54eb] hover:underline dark:text-[#7c9aff]"
        >
          Back to sign in
        </Link>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex justify-between gap-2">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e.key)}
              aria-label={`Digit ${index + 1}`}
              className="h-12 w-full rounded-lg border bg-white text-center font-mono text-[18px] font-semibold text-[#111318] focus:border-[#2f54eb] focus:outline-none focus:ring-2 focus:ring-[#2f54eb]/15 dark:bg-[#0f1115] dark:text-white"
            />
          ))}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Verify &amp; set up profile
        </Button>

        <div className="text-center text-[12.5px] text-[#636b78] dark:text-[#8a92a0]">
          Didn&apos;t receive a code?{" "}
          <button
            type="button"
            onClick={() => setResent(true)}
            className="font-medium text-[#111318] underline underline-offset-2 dark:text-[#eceef2] cursor-pointer"
          >
            {resent ? "Code resent (preview)" : "Resend code"}
          </button>
        </div>
      </form>
    </AuthShell>
  );
}
