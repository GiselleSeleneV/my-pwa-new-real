"use client"

import Login from "@/components/Login"
import { useRouteGuard } from "@/hooks/useRouteGuard";

export default function Home() {

  useRouteGuard({ isPublic: true });
  return (
    <main className="min-h-screen flex flex-col items-center justify-center not-last:bg-gray-200">

      <Login />

    </main>

  )
}