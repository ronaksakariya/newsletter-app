import { useState } from "react";
import { InputBase, Button, InputAdornment } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useRegister } from "../hooks/useAuth";

export default function Register() {
  const navigate = useNavigate();
  const registerMutation = useRegister();
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const organizationId = formData.get("organizationId") as string;

    try {
      await registerMutation.mutateAsync({
        fullName,
        email,
        password,
        organizationId,
      });
      navigate("/login");
    } catch (error) {
      const e = error as { response?: { data?: { message?: string } } };
      setErrorMsg(
        e.response?.data?.message || "Registration failed. Please try again."
      );
    }
  };

  return (
    <>
      <header className="mb-8">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface mb-2">
          Create an account
        </h2>
        <p className="font-body text-sm text-outline leading-relaxed">
          Start building your audience today.
        </p>
      </header>

      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        {errorMsg && (
          <div className="p-3 bg-error-container text-error text-sm rounded-lg font-medium">
            {errorMsg}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label
            className="font-label text-xs font-bold text-on-surface-variant tracking-wide"
            htmlFor="fullName"
          >
            Full Name
          </label>
          <InputBase
            id="fullName"
            name="fullName"
            type="text"
            placeholder="John Doe"
            required
            fullWidth
            startAdornment={
              <InputAdornment position="start" className="pl-3.5 pr-1 m-0">
                <span className="material-symbols-outlined text-outline text-opacity-50 text-[18px]">
                  person
                </span>
              </InputAdornment>
            }
            className="w-full border border-transparent rounded-lg font-body text-sm text-on-surface placeholder:text-outline/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 bg-surface-container-low focus-within:bg-surface-container-lowest transition-all"
            slotProps={{ input: { className: "py-3 pr-4 pl-1" } }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="font-label text-xs font-bold text-on-surface-variant tracking-wide"
            htmlFor="email"
          >
            Email Address
          </label>
          <InputBase
            id="email"
            name="email"
            type="email"
            placeholder="editor@newsroom.com"
            required
            fullWidth
            startAdornment={
              <InputAdornment position="start" className="pl-3.5 pr-1 m-0">
                <span className="material-symbols-outlined text-outline text-opacity-50 text-[18px]">
                  mail
                </span>
              </InputAdornment>
            }
            className="w-full border border-transparent rounded-lg font-body text-sm text-on-surface placeholder:text-outline/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 bg-surface-container-low focus-within:bg-surface-container-lowest transition-all"
            slotProps={{ input: { className: "py-3 pr-4 pl-1" } }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="font-label text-xs font-bold text-on-surface-variant tracking-wide"
            htmlFor="organizationId"
          >
            Organization ID
          </label>
          <InputBase
            id="organizationId"
            name="organizationId"
            type="text"
            placeholder="00000000-0000-0000-0000-000000000000"
            required
            fullWidth
            startAdornment={
              <InputAdornment position="start" className="pl-3.5 pr-1 m-0">
                <span className="material-symbols-outlined text-outline text-opacity-50 text-[18px]">
                  domain
                </span>
              </InputAdornment>
            }
            className="w-full border border-transparent rounded-lg font-body text-sm text-on-surface placeholder:text-outline/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 bg-surface-container-low focus-within:bg-surface-container-lowest transition-all"
            slotProps={{ input: { className: "py-3 pr-4 pl-1" } }}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            className="font-label text-xs font-bold text-on-surface-variant tracking-wide"
            htmlFor="password"
          >
            Password
          </label>
          <InputBase
            id="password"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            fullWidth
            startAdornment={
              <InputAdornment position="start" className="pl-3.5 pr-1 m-0">
                <span className="material-symbols-outlined text-outline text-opacity-50 text-[18px]">
                  lock
                </span>
              </InputAdornment>
            }
            className="w-full border border-transparent rounded-lg font-body text-sm text-on-surface placeholder:text-outline/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 bg-surface-container-low focus-within:bg-surface-container-lowest transition-all"
            slotProps={{ input: { className: "py-3 pr-4 pl-1" } }}
          />
        </div>

        <div className="mt-4">
          <Button
            type="submit"
            variant="contained"
            disableElevation
            fullWidth
            disabled={registerMutation.isPending}
            className="w-full bg-[#4f46e5] hover:bg-[#4338ca] text-white font-headline font-bold text-sm py-3.5 px-4 rounded-lg transition-all duration-200 flex justify-center items-center gap-2 normal-case disabled:opacity-70"
          >
            {registerMutation.isPending ? "Registering..." : "Register Account"}
          </Button>
        </div>
      </form>

      <footer className="mt-8 text-center">
        <p className="font-body text-xs font-semibold text-outline">
          Already have an account?
          <Link
            to="/login"
            className="text-[#4f46e5] hover:text-[#4338ca] transition-colors ml-1"
          >
            Sign in here
          </Link>
        </p>
      </footer>
    </>
  );
}
