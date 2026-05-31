# Illusions Project - Agent Guide

This document explains how to add new illusions to the gallery.

## Architecture Overview

The project uses **auto-discovery** via Vite's `import.meta.glob`. Illusions are organized as SvelteKit routes under `src/routes/(illusion)/`. Adding a new illusion requires creating a folder with 5 files - no modifications to the hub or routing are needed.

The auto-discovery glob pattern scans `/src/routes/**/meta.ts` and sorts illusions by the `order` field, then alphabetically by title.

## Adding a New Illusion

### Step 1: Create the folder

Create a new folder in `src/routes/(illusion)/` with a URL-safe slug name:

```
src/routes/(illusion)/your-illusion-name/
```

### Step 2: Create `meta.ts`

```typescript
import type { IllusionMeta } from '$lib/utils/illusion-loader';
import Description from './Description.svelte';

export const meta: IllusionMeta = {
  slug: 'your-illusion-name',    // Must match folder name
  title: 'Your Illusion Title',
  description: Description,       // Svelte component for rich text
  order: 2                        // Display order (lower = first)
};
```

### Step 3: Create `Description.svelte`

Rich text description shown on the gallery card:

```svelte
<p>
  Brief description of what this illusion demonstrates.
  Use <strong>bold</strong> and <em>italic</em> for emphasis.
</p>
```

### Step 4: Create `Explanation.svelte`

The scientific explanation shown in the "How It Works" modal:

```svelte
<div class="space-y-4">
  <p>Explanation of the illusion and the science behind it.</p>
  
  <p>You can use multiple paragraphs, lists, or any HTML structure here.</p>
</div>
```

### Step 5: Create `+page.ts`

SvelteKit load function that exports metadata and adjacent illusion navigation:

```typescript
import { meta } from './meta.js';
import { getAdjacentIllusions } from '$lib/utils/illusion-loader';

export function load() {
  return { meta, ...getAdjacentIllusions(meta.slug) };
}
```

### Step 6: Create `+page.svelte`

The main page that wires the illusion, explanation modal, and instructions:

```svelte
<script lang="ts">
  import { getContext } from 'svelte';
  import ExplanationModal from '$lib/components/ExplanationModal.svelte';
  import Illusion from './Illusion.svelte';
  import Explanation from './Explanation.svelte';

  const ctx = getContext<{ showExplanation: boolean; toggle: () => void }>('explanation');
</script>

<svelte:head>
  <title>Your Illusion Title | Illusions</title>
</svelte:head>

<Illusion />

<ExplanationModal visible={ctx.showExplanation} onDismiss={ctx.toggle}>
  <Explanation />
</ExplanationModal>
```

### Step 7: Create `Illusion.svelte`

The main interactive illusion component (no props - self-contained):

```svelte
<script lang="ts">
  // Your illusion state here
</script>

<div class="w-full h-full relative bg-gray-50">
  <!-- Your illusion content here -->
  <div class="flex items-center justify-center h-full">
    <p class="text-2xl text-gray-900">Illusion content goes here</p>
  </div>
</div>
```

### Step 8: Test locally

```bash
npm run dev
```

Visit `http://localhost:5173` to see your illusion in the gallery.

## File Structure Example

```
src/routes/(illusion)/peripheral-vision/
├── +page.ts            # SvelteKit load function
├── +page.svelte        # SvelteKit page wrapper
├── meta.ts             # Metadata (slug, title, description, order)
├── Description.svelte  # Rich description for hub card
├── Illusion.svelte     # Main interactive component
└── Explanation.svelte  # Scientific explanation for modal
```

## Context API

The explanation toggle is managed at the `(illusion)` layout level via Svelte context. In your `+page.svelte`, use:

```typescript
const ctx = getContext<{ showExplanation: boolean; toggle: () => void }>('explanation');
```

Then pass the `showExplanation` state to `ExplanationModal` and the `toggle` function to its `onDismiss` prop.

## Available Components

Import from `$lib/components/`:

- **ExplanationModal** - Modal overlay for explanation content
  - Props: `visible: boolean`, `onDismiss: () => void`, `title?: string` (default: `'How It Works'`), `buttonText?: string` (default: `'Got it'`), `children: Snippet`
  
- **IllusionCard** - Gallery card for displaying illusions on the hub
  - Props: `meta: IllusionMeta`
  
- **Navigation** - Previous/next navigation between illusions
  - Props: `prev?: IllusionMeta`, `next?: IllusionMeta`

## IllusionMeta Interface

```typescript
export interface IllusionMeta {
  slug: string;                    // URL-safe identifier
  title: string;                   // Display title
  description: Component | string; // Svelte component or plain text
  order: number;                   // Display order (lower = first)
}
```

## Utility Functions

From `$lib/utils/illusion-loader.ts`:

- `loadAllIllusions(): IllusionMeta[]` - Get all illusions sorted by order, then title
- `getAdjacentIllusions(slug: string): { prev?: IllusionMeta; next?: IllusionMeta }` - Get prev/next illusions
- `getAllSlugs(): string[]` - Get all illusion slugs

## Styling

- Use Tailwind CSS classes
- Light theme: `bg-gray-50`, `bg-white`, `text-gray-900`, `text-gray-700`
- The illusion container should be `w-full h-full relative`

## Order Values

The `order` field determines display order in the gallery:
- Lower numbers appear first
- Use increments of 1 for new illusions
- Check existing illusions to find the next available order number
