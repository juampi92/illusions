<script lang="ts">
  import type { Component } from 'svelte';
  import type { IllusionMeta } from '$lib/utils/illusion-loader';

  interface Props {
    meta: IllusionMeta;
  }

  let { meta }: Props = $props();

  // Derive whether description is a component
  let isComponent = $derived(typeof meta.description !== 'string');
  let DescriptionComponent = $derived(
    isComponent ? (meta.description as Component) : null
  );
</script>

<article class="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-400/20 group">
  <div class="aspect-video bg-gradient-to-br from-purple-600/20 to-blue-600/20 flex items-center justify-center">
    <span class="text-5xl font-bold text-black/10 group-hover:text-black/20 transition-colors">
      {meta.title.charAt(0)}
    </span>
  </div>

  <div class="p-5">
    <h2 class="text-xl font-semibold text-gray-900 mb-2">{meta.title}</h2>
    <div class="text-gray-500 text-sm leading-relaxed">
      {#if DescriptionComponent}
        <DescriptionComponent />
      {:else}
        <p>{meta.description}</p>
      {/if}
    </div>
  </div>
</article>
