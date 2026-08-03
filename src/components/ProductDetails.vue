<template>
  <div class="popup-overlay" @click.self="closePopup">

    <div class="popup-card">

      <button
        class="btn-close float-end"
        @click="closePopup"
      ></button>

      <img
        :src="state.product.image"
        class="img-fluid mb-3"
        style="height:220px;object-fit:contain"
      >

      <h4>{{ state.product.title }}</h4>

      <h5 class="text-success">
        ${{ state.product.price }}
      </h5>

      <p class="mt-3">
        {{ state.product.description }}
      </p>

      <div class="d-flex gap-2 mt-4">

        <button
          class="btn btn-danger flex-fill"
          @click="removeProduct"
        >
          Remove Product
        </button>

        <button
          class="btn btn-secondary flex-fill"
          @click="closePopup"
        >
          Close
        </button>

      </div>

    </div>

  </div>
</template>

<script setup>

import { reactive, watch } from 'vue'

const props = defineProps({
  product: Object
})

const emit = defineEmits([
  'remove',
  'close'
])

const state = reactive({
  product: {}
})

watch(
  () => props.product,
  (newProduct) => {
    state.product = newProduct
  },
  {
    immediate: true
  }
)

function removeProduct() {
  emit('remove', state.product.id)
}

function closePopup() {
  emit('close')
}

</script>

<style scoped>

.popup-overlay{
  position:fixed;
  inset:0;
  background:rgba(0,0,0,.45);
  display:flex;
  justify-content:center;
  align-items:center;
  z-index:9999;
}

.popup-card{
  background:white;
  width:700px;
  max-width:90%;
  border-radius:10px;
  padding:25px;
  box-shadow:0 0 15px rgba(0,0,0,.3);
}

</style>