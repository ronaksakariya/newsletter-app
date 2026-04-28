import { useState } from "react";
import { InputBase, Button } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useLogin } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const loginMutation = useLogin();
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await loginMutation.mutateAsync({ email, password });
      navigate("/dashboard");
    } catch (error) {
      const e = error as { response?: { data?: { message?: string } } };
      setErrorMsg(e.response?.data?.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <>
      <div className="mb-10 flex flex-col items-start">
        <h2 className="font-headline text-[1.75rem] leading-tight font-bold tracking-tight text-on-surface mb-2">
          Sign in
        </h2>
        <p className="font-body text-sm text-on-surface-variant">
          Sign in to your publisher workspace.
        </p>
      </div>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {errorMsg && (
          <div className="p-3 bg-error-container text-error text-sm rounded-lg font-medium">
            {errorMsg}
          </div>
        )}
        <div className="space-y-2">
          <label
            className="block font-label text-sm font-semibold text-on-surface-variant"
            htmlFor="email"
          >
            Email address
          </label>
          <div className="relative">
            <InputBase
              id="email"
              name="email"
              type="email"
              placeholder="name@publication.com"
              required
              fullWidth
              className="bg-surface-container-low border border-transparent text-on-surface text-base rounded-lg block p-3.5 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-surface-container-lowest transition-all placeholder:text-outline/50"
              slotProps={{ input: { className: "p-0" } }}
            />
          </div>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              className="block font-label text-sm font-semibold text-on-surface-variant"
              htmlFor="password"
            >
              Password
            </label>
            <a
              href="#"
              className="font-label text-xs font-semibold text-primary hover:text-primary-container transition-colors"
            >
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <InputBase
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              fullWidth
              className="bg-surface-container-low border border-transparent text-on-surface text-base rounded-lg block p-3.5 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 focus-within:bg-surface-container-lowest transition-all placeholder:text-outline/50"
              slotProps={{ input: { className: "p-0" } }}
            />
          </div>
        </div>
        <div className="pt-4">
          <Button
            type="submit"
            variant="contained"
            disableElevation
            fullWidth
            disabled={loginMutation.isPending}
            className="text-on-primary bg-primary hover:bg-primary-container focus:ring-4 focus:outline-none focus:ring-primary/20 font-body font-semibold rounded-lg text-[15px] px-5 py-4 text-center transition-all duration-300 flex items-center justify-center gap-2 capitalize disabled:opacity-70"
          >
            {loginMutation.isPending ? "Signing in..." : "Sign in to Workspace"}
          </Button>
        </div>
        <div className="text-center pt-4">
          <p className="text-sm font-body text-on-surface-variant">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline"
            >
              Register here
            </Link>
          </p>
        </div>
      </form>
    </>
  );
}
