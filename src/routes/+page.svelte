<script lang="ts">
  import { base } from '$app/paths';
  import { loadAllIllusions, IllusionCard } from '$lib';

  const illusions = loadAllIllusions();
</script>

<svelte:head>
  <title>Illusions Gallery</title>
  <meta name="description" content="Explore visual perception through interactive optical illusions" />
</svelte:head>

<main class="min-h-screen px-4 py-12 md:px-8 md:py-16" style="background-color: #fff; background-image: radial-gradient(circle, #00000012 1.5px, #0000 1.5px); background-size: 18px 18px;">
  <div class="max-w-6xl mx-auto">
    <header class="text-center mb-12">
      <h1 class="mb-4 font-mono text-[1.75rem] font-bold tracking-[0.04em] text-[#6741d9]">
        Illusions
      </h1>
      <p class="text-gray-500 text-lg max-w-3xl mx-auto">
        A compilation of my favourite illusions that expose the <b>beautiful flaws</b> of our perception.<br/>
        Each one includes instructions to trigger it and an explanation of why it works.
      </p>
    </header>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each illusions as meta}
        <a href="{base}/{meta.slug}/" class="block">
          <IllusionCard {meta} />
        </a>
      {/each}
    </div>
  </div>
</main>
