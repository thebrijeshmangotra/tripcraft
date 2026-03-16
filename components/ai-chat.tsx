'use client'

import { useState } from 'react'
import { useAIGenerate, useAIModels } from '@/lib/hooks/use-ai'
import { useAIStore } from '@/lib/stores/ai-store'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

export default function AIChat() {
  const [prompt, setPrompt] = useState('')
  const { mutate: generateResponse, isPending } = useAIGenerate()
  const { data: models } = useAIModels()
  const { responses } = useAIStore()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    
    generateResponse({
      model: 'qwen2.5:7b',
      prompt: prompt.trim(),
    })
    setPrompt('')
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {responses.map((response) => (
          <div key={response.id} className="space-y-2">
            <div className="bg-blue-100 p-3 rounded-lg">
              <strong>You:</strong> {response.prompt}
            </div>
            <div className="bg-gray-100 p-3 rounded-lg">
              <strong>AI:</strong> {response.isLoading ? 'Thinking...' : response.response}
            </div>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit} className="p-4 border-t">
        <div className="flex gap-2">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask about your trip..."
            className="flex-1"
            rows={2}
          />
          <Button type="submit" disabled={isPending || !prompt.trim()}>
            {isPending ? 'Sending...' : 'Send'}
          </Button>
        </div>
      </form>
    </div>
  )
}
