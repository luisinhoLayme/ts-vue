<script setup lang='ts'>
import { RouterLink } from 'vue-router';
import type { RouterLinks } from '@/router/list-routes'
import { computed, toRef } from 'vue';

interface Props {
  title?: string
  links: Array<RouterLinks>
  isSecondary?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: 'CompApp',
  isSecondary: false
})

// const links = toRef(props, 'links')
const links = computed(() => props.links.filter(link => link.visible))

</script>

<template>
  <nav>
    <template v-if="!props.isSecondary">
      <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="25" height="25" />
      <span>{{ $props.title }}</span>
      <!-- <span v-if="$props.title">{{ $props.title }}</span> -->
    </template>

    <RouterLink
      v-for="link of links"
      :key="link.path"
      :to="link.path">
      {{ link.title }}
    </RouterLink>
    <!-- <RouterLink to="/about">About</RouterLink> -->
    <!-- <RouterLink to="/counter">Counter</RouterLink> -->
  </nav>
</template>

<style scoped>
nav {
  display: flex;
}

nav a.router-link-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}

nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

/* @media (min-width: 1024px) { */
/*   .logo { */
/*     margin: 0 2rem 0 0; */
/*   } */
/**/
/*   nav { */
/*     text-align: left; */
/*     margin-left: -1rem; */
/*     font-size: 1rem; */
/**/
/*     padding: 1rem 0; */
/*     margin-top: 1rem; */
/*   } */
/* } */
</style>
