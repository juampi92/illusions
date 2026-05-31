<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    visible: boolean;
    onDismiss: () => void;
    title?: string;
    buttonText?: string;
    children: Snippet;
  }

  let {
    visible,
    onDismiss,
    title = 'How It Works',
    buttonText = 'Got it',
    children
  }: Props = $props();
</script>

{#if visible}
  <div
    class="fixed inset-0 bg-black/60 flex items-center justify-center z-50 transition-opacity duration-500 p-4"
    role="dialog"
    aria-modal="true"
    aria-labelledby="explanation-title"
  >
    <div class="bg-white p-6 md:p-8 rounded-xl max-w-3xl w-full text-gray-900 overflow-y-auto max-h-[90vh]">
      <h3 id="explanation-title" class="text-2xl font-bold mb-6">{title}</h3>

      <div class="space-y-4 text-gray-700">
        {@render children()}
      </div>

      <button
        onclick={(e) => {
          e.stopPropagation();
          onDismiss();
        }}
        class="mt-8 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors"
      >
        {buttonText}
      </button>
    </div>
  </div>
{/if}
