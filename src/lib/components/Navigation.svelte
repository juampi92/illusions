<script lang="ts">
  import { ChevronLeft, ChevronRight } from 'lucide-svelte';
  import { base } from '$app/paths';
  import type { IllusionMeta } from '$lib/utils/illusion-loader';

  interface Props {
    prev?: IllusionMeta;
    next?: IllusionMeta;
  }

  let { prev, next }: Props = $props();
</script>

<nav class="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-50">
  {#if prev}
    <a
      href="{base}/{prev.slug}/"
      class="flex items-center gap-2 px-4 py-3 bg-gray-800/90 hover:bg-gray-700/90 rounded-lg text-white transition-colors backdrop-blur-sm group"
    >
      <ChevronLeft size={20} />
      <span class="max-w-32 truncate text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        {prev.title}
      </span>
    </a>
  {:else}
    <div class="flex items-center px-4 py-3 bg-gray-800/50 rounded-lg text-gray-600 cursor-not-allowed">
      <ChevronLeft size={20} />
    </div>
  {/if}

  {#if next}
    <a
      href="{base}/{next.slug}/"
      class="flex items-center gap-2 px-4 py-3 bg-gray-800/90 hover:bg-gray-700/90 rounded-lg text-white transition-colors backdrop-blur-sm group"
    >
      <span class="max-w-32 truncate text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        {next.title}
      </span>
      <ChevronRight size={20} />
    </a>
  {:else}
    <div class="flex items-center px-4 py-3 bg-gray-800/50 rounded-lg text-gray-600 cursor-not-allowed">
      <ChevronRight size={20} />
    </div>
  {/if}
</nav>
