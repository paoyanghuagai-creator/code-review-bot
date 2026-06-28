"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [repoUrl, setRepoUrl] = useState("")
  const router = useRouter()

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="flex w-full max-w-md flex-col items-center gap-4 px-4">
        <h1 className="text-2xl font-bold tracking-tight">Code Review Bot</h1>
        <Input
          type="url"
          placeholder="粘贴 GitHub 仓库地址"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          className="w-full"
        />
        <Button
          className="w-full bg-blue-600 hover:bg-blue-700"
          onClick={() => router.push("/dashboard")}
        >
          开始审查
        </Button>
      </div>
    </div>
  )
}
