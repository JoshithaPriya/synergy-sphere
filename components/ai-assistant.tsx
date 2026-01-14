"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { X } from "lucide-react"

type Props = {
  isOpen: boolean
  onClose: () => void
  projectTitle: string
  tasks: any
}

export function AIAssistant({ isOpen, onClose, projectTitle, tasks }: Props) {
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    {
      role: "ai",
      text: `Hi! I'm your AI assistant for "${projectTitle}". How can I help you?`,
    },
  ])

  const [input, setInput] = useState("")

  if (!isOpen) return null

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage = input
    setInput("")

    setMessages((prev) => [...prev, { role: "user", text: userMessage }])

    // SIMPLE AI LOGIC
    let reply = "I'm here to help 😊"

    if (userMessage.toLowerCase().includes("task")) {
      reply = `You currently have ${
        tasks.todo.length + tasks.inProgress.length + tasks.done.length
      } tasks in this project.`
    } else if (userMessage.toLowerCase().includes("suggest")) {
      reply =
        "Suggested tasks:\n• Setup project structure\n• Design UI\n• Implement backend API\n• Testing & deployment"
    } else if (userMessage.toLowerCase().includes("deadline")) {
      reply = "Make sure to prioritize high-impact tasks first to meet deadlines."
    }

    setTimeout(() => {
      setMessages((prev) => [...prev, { role: "ai", text: reply }])
    }, 600)
  }

  return (
    <div className="fixed left-0 top-0 h-full w-80 border-r bg-background z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold">AI Assistant</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`rounded-lg p-3 text-sm ${
              m.role === "ai"
                ? "bg-muted text-foreground"
                : "bg-orange-500 text-white ml-auto"
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>

      <div className="p-4 border-t flex gap-2">
        <Input
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <Button onClick={handleSend}>Send</Button>
      </div>
    </div>
  )
}
