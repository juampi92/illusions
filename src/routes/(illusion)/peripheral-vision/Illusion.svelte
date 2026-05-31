<script lang="ts">
  let phase = $state<'intro' | 'active'>('intro');

  let colors = $state([
    { id: 1, color: '#FF6B6B', position: 'left' as const },
    { id: 2, color: '#4ECDC4', position: 'left' as const },
    { id: 3, color: '#FFE66D', position: 'right' as const },
    { id: 4, color: '#95E1D3', position: 'right' as const }
  ]);

  const colorPalette = ['#FF6B6B', '#FFD93D', '#A0A0A0', '#B19CD9', '#6BCB77', '#4D96FF', '#FF9F43'];

  const displayColors = $derived(
    phase === 'intro' ? colors.map((c) => ({ ...c, color: '#9CA3AF' })) : colors
  );

  function handleClick() {
    if (phase === 'intro') {
      phase = 'active';
    }
    colors = colors.map((circle) => ({
      ...circle,
      color: colorPalette[Math.floor(Math.random() * colorPalette.length)]
    }));
  }

  function getCircleTop(idx: number): string {
    return `${40 + (idx % 2) * 20}%`;
  }
</script>

<div
  class="w-full h-full relative bg-gray-50 cursor-pointer select-none"
  onclick={handleClick}
  onkeydown={(e) => e.key === 'Enter' && handleClick()}
  role="button"
  tabindex="0"
  aria-label="Click to change colors"
>
  <!-- Central fixation point with contextual instructions -->
  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
    {#if phase === 'intro'}
      <p class="text-gray-400 text-sm text-center max-w-xs opacity-70 leading-relaxed">
        Fix your gaze on this dot and notice the circles on the sides using only your peripheral vision.
      </p>
    {/if}

    <div class="w-4 h-4 bg-gray-900 rounded-full shadow-lg flex-shrink-0"></div>

    {#if phase === 'intro'}
      <p class="text-gray-400 text-sm text-center max-w-xs opacity-70 leading-relaxed">
        Without moving your eyes, click anywhere, then try to guess the new colors from the sides.
      </p>
    {/if}
  </div>

  <!-- Peripheral circles -->
  {#each displayColors as circle, idx (circle.id)}
    <div
      class="absolute -translate-y-1/2 transition-colors duration-300"
      style="{circle.position}: 5%; top: {getCircleTop(idx)}"
    >
      <div
        class="w-16 h-16 rounded-full shadow-xl transition-colors duration-300"
        style="background-color: {circle.color}"
      ></div>
    </div>
  {/each}

  <!-- Hint text -->
  <div class="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 text-center">
    {#if phase === 'active'}
      <p class="text-sm opacity-70 max-w-sm">
        Can you spot the new color using only your peripheral vision? Do the colors shift when you look directly at them?
      </p>
    {/if}
  </div>
</div>
