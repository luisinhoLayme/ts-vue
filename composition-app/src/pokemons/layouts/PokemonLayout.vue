<script setup lang='ts'>
import Navbar from '@/shared/components/NavBar.vue'
import { pokemonRoute } from '../router';
import type { RouterLinks } from '@/router/list-routes';

const routerLinks: RouterLinks[] = pokemonRoute.children?.map(({ name, path, props }) => ({
  name: name?.toString() ?? '',
  path,
  title: (props as { title: string }).title,
  visible: (props as { visible: boolean }).visible
})) || []
</script>

<template>
  <!-- <div>PokemonLayout</div> -->

  <Navbar :links="routerLinks" is-secondary />

  <!-- <Suspense> -->
    <RouterView />

  <!--   <template #fallback> -->
  <!--     Loading... -->
  <!--   </template> -->
  <!-- </Suspense> -->

</template>

<style scoped>

</style>
