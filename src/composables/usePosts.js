import { ref } from 'vue'

export function usePosts() {

    const posts = ref([])

    const error = ref(null)

    async function fetchPosts() {

        try {

            const response = await fetch(
                'https://jsonplaceholder.typicode.com/posts'
            )

            if (!response.ok) {

                throw new Error('Failed To Fetch Posts')

            }

            posts.value = await response.json()

        }

        catch (err) {

            error.value = err.message

        }

    }

    return {

        posts,

        error,

        fetchPosts

    }

}