import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePostStore = defineStore('postStore', () => {
  const posts = ref([
    {
      id: 1,
      title: "Сегодня было замечательное предложение пойти поужинать этим вечером. Главное, чтобы погода была преимущественно теплой.",
      comments: [
        { id: 1, text: "Самый яркий комментарий в этом посте" },
        { id: 2, text: "Один из бессмысленный комментарий в этом посте" }
      ]
    },
    {
      id: 2,
      title: "Краткосрочное вымышленное преломление может выполнять особую роль в   пространстве главной роли игрока ",
      comments: [
        { id: 1, text: "Очень научно и непонятно" },
      ]
    }
  ])

  function addPost(title) {
    if (!title.trim()) return
    const newPost = {
      id: Date.now(),
      title: title,
      comments: []
    }
    posts.value.unshift(newPost)
  }

  function deletePost(postId) {
    posts.value = posts.value.filter(p => p.id !== postId)
  }

  function updatePost(postId, newTitle) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.title = newTitle
    }
  }

  function addComment(postId, commentText) {
    if (!commentText.trim()) return
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      const newComment = {
        id: Date.now(),
        text: commentText
      }
      post.comments.push(newComment)
    }
  }

  function deleteComment(postId, commentId) {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.comments = post.comments.filter(c => c.id !== commentId)
    }
  }

  return { posts, addPost, deletePost, updatePost, addComment, deleteComment }
})