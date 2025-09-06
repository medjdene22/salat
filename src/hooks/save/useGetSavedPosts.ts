import { getPostsByIds } from '@/data/posts'
import { useQuery } from '@tanstack/react-query'

export const useGetSavedPosts = () => {
  const query = useQuery({
    queryKey: ['saved'],
    queryFn: async () => {
      const ids = JSON.parse(
        localStorage.getItem('savedPosts') || '[]',
      ) as number[]

      const { posts } = await getPostsByIds(ids)
      return posts
    },
  })
  return query
}
