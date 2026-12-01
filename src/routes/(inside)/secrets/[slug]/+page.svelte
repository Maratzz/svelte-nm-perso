<script>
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