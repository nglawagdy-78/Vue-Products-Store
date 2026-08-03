<template>

<div class="text-center">

<h2>

Shared Counter

</h2>

<h1 class="display-3">

{{ counter }}

</h1>

<button
class="btn btn-success me-2"
@click="increase"
>

Increase

</button>

<button
class="btn btn-danger me-2"
@click="decrease"
>

Decrease

</button>

<button
class="btn btn-primary"
@click="increaseLater"
>

Increase After 2 Seconds

</button>

</div>

</template>

<script setup>

import { computed } from 'vue'

import { useStore } from 'vuex'

const store=useStore()

const counter=computed(()=>{

return store.state.counter

})

function increase(){

store.commit('increment')

}

function decrease(){

store.commit('decrement')

}

function increaseLater(){

store.dispatch(

'incrementAfterTwoSeconds'

)

}

</script>