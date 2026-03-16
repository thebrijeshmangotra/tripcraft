import { useMutation, useQuery } from '@tanstack/react-query'
import { useAIStore } from '@/lib/stores/ai-store'

interface OllamaRequest {
  model: string
  prompt: string
  stream?: boolean
}

interface OllamaResponse {
  model: string
  response: string
  done: boolean
}

const generateAIResponse = async (request: OllamaRequest): Promise<OllamaResponse> => {
  const response = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...request, stream: false }),
  })
  
  if (!response.ok) throw new Error('AI request failed')
  return response.json()
}

export const useAIGenerate = () => {
  const { addResponse, updateResponse } = useAIStore()
  
  return useMutation({
    mutationFn: generateAIResponse,
    onMutate: (variables) => {
      const id = Date.now().toString()
      const newResponse = {
        id,
        prompt: variables.prompt,
        response: '',
        timestamp: Date.now(),
        isLoading: true,
      }
      addResponse(newResponse)
      return { id }
    },
    onSuccess: (data, variables, context) => {
      if (context?.id) {
        updateResponse(context.id, {
          response: data.response,
          isLoading: false,
        })
      }
    },
    onError: (error, variables, context) => {
      if (context?.id) {
        updateResponse(context.id, {
          response: 'Error generating response',
          isLoading: false,
        })
      }
    },
  })
}

export const useAIModels = () => {
  return useQuery({
    queryKey: ['ai-models'],
    queryFn: async () => {
      const response = await fetch('http://localhost:11434/api/tags')
      if (!response.ok) throw new Error('Failed to fetch models')
      return response.json()
    },
  })
}
