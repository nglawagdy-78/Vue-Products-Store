import { createRouter, createWebHistory } from 'vue-router'

import Products from '../pages/Products.vue'
import Posts from '../pages/Posts.vue'
import Counter from '../pages/Counter.vue'

const routes = [

    {

        path: '/',

        component: Products

    },

    {

        path: '/posts',

        component: Posts

    },

    {

        path: '/counter',

        component: Counter

    }

]

const router = createRouter({

    history: createWebHistory(),

    routes

})

export default router