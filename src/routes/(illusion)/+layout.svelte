<script lang="ts">
  import { setContext } from 'svelte';
  import { page } from '$app/stores';
  import { base } from '$app/paths';
  import { Info, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-svelte';

  let { children } = $props();

  let showExplanation = $state(false);

  setContext('explanation', {
    get showExplanation() {
      return showExplanation;
    },
    toggle: () => {
      showExplanation = !showExplanation;
    }
  });
</script>

<div class="w-full h-screen relative bg-white">
  <header class="absolute top-0 left-0 right-0 z-20 flex items-center gap-4 p-4 md:p-6">
    <a
      href="{base}/"
      class="flex items-center gap-2 px-3 py-2 bg-white/90 hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-900 text-sm transition-colors backdrop-blur-sm"
    >
      <ArrowLeft size={18} />
      <span class="hidden sm:inline">Gallery</span>
    </a>

    {#if $page.data.prev}
      <a
        href="{base}/{$page.data.prev.slug}/"
        class="flex items-center px-3 py-2 bg-white/90 hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-900 transition-colors backdrop-blur-sm"
        aria-label="Previous: {$page.data.prev.title}"
      >
        <ChevronLeft size={18} />
      </a>
    {:else}
      <div class="flex items-center px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-300 cursor-not-allowed">
        <ChevronLeft size={18} />
      </div>
    {/if}

    <h1 class="font-mono text-xl md:text-2xl font-bold text-gray-900 flex-1">
      {$page.data.meta?.title ?? ''}
    </h1>

    {#if $page.data.next}
      <a
        href="{base}/{$page.data.next.slug}/"
        class="flex items-center px-3 py-2 bg-white/90 hover:bg-gray-100 border border-gray-200 rounded-lg text-gray-900 transition-colors backdrop-blur-sm"
        aria-label="Next: {$page.data.next.title}"
      >
        <ChevronRight size={18} />
      </a>
    {:else}
      <div class="flex items-center px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-gray-300 cursor-not-allowed">
        <ChevronRight size={18} />
      </div>
    {/if}

    <button
      onclick={() => {
        showExplanation = !showExplanation;
      }}
      class="flex items-center gap-2 px-3 py-2 bg-white/90 hover:bg-gray-100 border border-gray-200 text-gray-900 rounded-lg transition-colors backdrop-blur-sm"
      aria-label="How it works"
    >
      <Info size={18} />
      <span class="hidden sm:inline text-sm">How it works</span>
    </button>
  </header>

  <div class="w-full h-full">
    {@render children()}
  </div>
</div>
