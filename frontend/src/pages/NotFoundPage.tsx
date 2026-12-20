import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fafafa] px-4 text-center dark:bg-[#0b0c0e]">
      <p className="font-mono text-[12px] text-[#8a92a0]">404</p>
      <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-[#111318] dark:text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-sm text-[14px] text-[#525866] dark:text-[#98a0ae]">
        The page you requested does not exist or has been moved.
      </p>
      <Link to="/" className="mt-6">
        <Button>Return home</Button>
      </Link>
    </div>
  );
}
