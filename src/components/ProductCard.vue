<template>
  <div class="card h-100 shadow-sm">

    <img
      :src="product.image"
      :alt="product.title"
      class="card-img-top p-3"
      style="height:200px; object-fit:contain"
    >

    <div class="card-body d-flex flex-column">

      <h6 class="card-title">
        {{ product.title }}
      </h6>

      <h5 class="text-success mb-3">
        ${{ product.price }}
      </h5>

      <button
        class="btn btn-primary mt-auto"
        @click="$emit('show-details', product)"
      >
        Details
      </button>

    </div>

  </div>
</template>

<script setup>

defineProps({
  product: Object
})

defineEmits([
  'show-details'
])

</script>