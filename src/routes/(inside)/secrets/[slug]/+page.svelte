<script>
  import { goto } from "$app/navigation"
  import { isUnlocked } from "$lib/utils/index.js"

  let { data } = $props()

  // Same lock as the calendar, so the secret pages can't be shared as URLs.
  $effect(() => {
    if (typeof window !== 'undefined' && !isUnlocked()) {
        goto('/secrets/scratchy-porte')
    }
  })
</script>

<svelte:head>
    <title>{data.door.title}</title>
</svelte:head>

<div class="door-text">

    <svelte:component this={data.door.component} />

    <a href="/secrets/calendar">← Revenir au calendrier</a>
</div>

<style lang="scss">
  .door-text :global(p) {
    white-space: pre-wrap;
    margin-top: 0;
  }
</style>