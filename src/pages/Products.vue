<template>
  <div class="container mt-4">

    <h2 class="mb-4">
      Products
    </h2>

    <input
      type="text"
      class="form-control mb-4"
      placeholder="Search Product..."
      v-model="search"
    >

    <div class="row">

      <div
        class="col-md-4 mb-4"
        v-for="product in filteredProducts"
        :key="product.id"
      >

        <ProductCard
          :product="product"
          @show-details="selectProduct"
        />

      </div>

    </div>

    <ProductDetails
      v-if="selectedProduct"
      :product="selectedProduct"
      @remove="removeProduct"
      @close="closeDetails"
    />

  </div>
</template>

<script setup>

import {
  ref,
  computed,
  watch,
  watchEffect,
  onMounted
} from 'vue'

import ProductCard from '../components/ProductCard.vue'
import ProductDetails from '../components/ProductDetails.vue'

const products = ref([])

const search = ref('')

const selectedProduct = ref(null)

async function loadProducts() {

  const response = await fetch(
    'https://fakestoreapi.com/products'
  )

  products.value = await response.json()

}

onMounted(() => {

  loadProducts()

})

const filteredProducts = computed(() => {

  return products.value.filter(product =>

    product.title
      .toLowerCase()
      .includes(search.value.toLowerCase())

  )

})

watch(search, (newValue, oldValue) => {

  console.log('Old Value:', oldValue)

  console.log('New Value:', newValue)

})

watchEffect(() => {

  console.log(
    'Displayed Products:',
    filteredProducts.value.length
  )

})

function selectProduct(product) {

  selectedProduct.value = product

}

function closeDetails() {

  selectedProduct.value = null

}

function removeProduct(id) {

  products.value = products.value.filter(product => product.id !== id)

  selectedProduct.value = null

}

</script>