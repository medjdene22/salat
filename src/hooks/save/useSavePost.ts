import { toast } from 'sonner'
import { useQueryClient, useMutation } from '@tanstack/react-query'

export const useSavePost = () => {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: async (postId) => {
      const savedPosts = JSON.parse(localStorage.getItem('savedPosts') || '[]')
      // Avoid duplicates
      if (!savedPosts.includes(postId)) {
        savedPosts.push(postId)
        localStorage.setItem('savedPosts', JSON.stringify(savedPosts))
      }
    },
    onSuccess: () => {
      toast.success('Saved successfully')
      queryClient.invalidateQueries({ queryKey: ['saved'] })
    },
    onError: () => {
      toast.error('Failed to save')
    },
  })

  return mutation
}
