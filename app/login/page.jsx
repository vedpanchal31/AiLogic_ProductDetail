"use client";

import { useActionState } from "react";
import { login } from "../action";

const LoginPage = () => {
  const [error, formAction, pending] = useActionState(login, "");
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <form
        action={formAction}
        className="w-80 space-y-4 rounded-xl border bg-white p-6 shadow-sm"
      >
        <div>
          <h1 className="text-xl font-bold text-gray-900">Sign in</h1>
        </div>

        <div className="space-y-3">
          <input
            name="username"
            defaultValue="admin@test.com"
            placeholder="User Name"
            required
            className="w-full rounded border p-2"
          />
          <input
            name="password"
            type="password"
            defaultValue="admin123"
            placeholder="Password"
            required
            className="w-full rounded border p-2"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded bg-indigo-600 p-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {pending ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </main>
  );
};

export default LoginPage;
