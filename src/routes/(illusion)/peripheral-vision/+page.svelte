<script lang="ts">
  import { getContext } from 'svelte';
  import ExplanationModal from '$lib/components/ExplanationModal.svelte';
  import Illusion from './Illusion.svelte';
  import Explanation from './Explanation.svelte';

  const ctx = getContext<{ showExplanation: boolean; toggle: () => void }>('explanation');
</script>

<svelte:head>
  <title>Peripheral Color Vision | Illusions</title>
</svelte:head>

<Illusion />

<ExplanationModal visible={ctx.showExplanation} onDismiss={ctx.toggle}>
  <Explanation />
</ExplanationModal>
