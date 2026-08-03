<template>

<div>

<nav class="navbar navbar-expand-lg navbar-dark bg-dark">

<div class="container">

<RouterLink
class="navbar-brand"
to="/"
>

Vue Lab

</RouterLink>

<div>

<RouterLink
class="btn btn-outline-light me-2"
to="/"
>

Products

</RouterLink>

<RouterLink
class="btn btn-outline-light me-2"
to="/posts"
>

Posts

</RouterLink>

<RouterLink
class="btn btn-outline-light"
to="/counter"
>

Counter

</RouterLink>

</div>

</div>

</nav>

<div class="container mt-4">

<RouterView />

</div>

</div>

</template>

<script setup>

</script>