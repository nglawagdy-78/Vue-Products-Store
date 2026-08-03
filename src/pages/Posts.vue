<template>

<div>

<h2 class="mb-4">

Posts

</h2>

<div
v-if="error"
class="alert alert-danger"
>

{{ error }}

</div>

<div
class="card mb-3"
v-for="post in posts"
:key="post.id"
>

<div class="card-body">

<h5>

{{ post.title }}

</h5>

<p>

{{ post.body }}

</p>

</div>

</div>

</div>

</template>

<script setup>

import { onMounted } from 'vue'

import { usePosts } from '../composables/usePosts'

const {

posts,

error,

fetchPosts

}=usePosts()

onMounted(()=>{

fetchPosts()

})

</script>