<script lang="ts">
  import { onMount } from 'svelte'
  import { goto } from '$app/navigation'
  import { UNLOCK_KEY, isUnlocked } from '$lib/utils'
  import { Doors } from '$lib/utils/doors'

  let ready = false
  let opened: boolean[] = Array(25).fill(false)

  let currentDay = 0

  onMount(() => {
    if (!isUnlocked()) {
        goto('/secrets/scratchy-porte')
        return
    }

    const now = new Date()
    //currentDay = now.getMonth() === 11 ? now.getDate() : 0
    //calendar is finished so day is hardcoded so that it is permanently unlocked
    currentDay = 25

    try {
        const saved = localStorage.getItem(`${UNLOCK_KEY}-opened`)
        if (saved) opened = JSON.parse(saved) as boolean[]
    } catch { /* ignore corrupted state */ }

    ready = true
  })

  function toggle(day: number) {
    if (day > currentDay) return
    opened[day - 1] = !opened[day - 1]
    opened = [...opened]
    localStorage.setItem(`${UNLOCK_KEY}-opened`, JSON.stringify(opened))
  }
</script>

<svelte:head>
    <title>Calendrier de l'Après</title>
</svelte:head>

{#if ready}
<div class="container">
  <h1>Un calendrier de l'Après, à gratter</h1>

  <p>Félicitations, vous avez trouvé la vraie fin de Scratchy ! Ce calendrier de l'Après fonctionne comme un calendrier de l'Avent, c'est juste qu'il vient <i>après</i> tous les efforts effectués pour l'atteindre 😉 derrière chaque porte se trouve un lien qui mène vers des bouts de texte, des poèmes, des ébauches de critique. Tous les textes ont comme point commun de ne jamais avoir été publiés, soit parce qu'ils sont encore à l'état de brouillon, soit parce que je n'étais pas satisfait d'eux, soit parce que c'est du matériel de travail toujours en cours. C'est un calendrier qui montre un petit peu l'envers du décors, du contenu bonus post-game, pour les plus acharné-e-s d'entre vous qui ont résolu Scratchy.<br>
  Bonne lecture ! ❤️</p>

  <p>
    PS: votre progression, que ce soit les jours ouverts ou la résolution du calendrier, passe par votre navigateur. Si vous ouvrez les pages sur un nouvel appareil ou que vous effacez les données du site, vous perdrez tout !
  </p>

  <div class="grid">
    {#each Array(25) as _, i}
    {@const day = i + 1}
    {@const available = day <= currentDay}
    {#if opened[i]}
    <!-- Open doors are a div (not a button) so the link inside is valid HTML. -->
    <div class="door open" aria-label={`Jour ${day}, ouvert`}>
      <p class="content">{Doors[i].title}</p>
      <a class="door-link" href={`/secrets/${Doors[i].slug}`}>Lire →</a>
    </div>
    {:else}
    <button
      class="door"
      class:available
      class:locked={!available}
      onclick={() => toggle(day)}
      disabled={!available}
      aria-label={`Jour ${day}${available ? '' : ', verouillé'}`}
    >
      <span class="day">{day}</span>
    </button>
    {/if}

    {/each}
  </div>
</div>
{/if}

<style>
  .container {
    margin: 2rem auto;
    font-family: system-ui, sans-serif;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 0.75rem;
  }

  .door {
    aspect-ratio: 1;
    border: 2px solid #ccc;
    border-radius: 8px;
    font-size: 1.5rem;
    cursor: pointer;
    transition: transform 0.15s;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.25rem;
  }

  .door.available {
    border-color: #22c55e;
    background: #f0fdf4;
  }

  .door.available:hover {
    transform: scale(1.05);
  }

  .door.locked {
    opacity: 0.4;
    cursor: not-allowed;
    background: #eee;
  }

  .door.open {
    background: #fef3c7;
    border-color: #f59e0b;
    font-size: 0.9rem;
    padding: 0.5rem;
    overflow: hidden;
  }

  .content {
    margin: 0;
    font-size: 0.8rem;
  }

  .door-link {
    font-size: 0.8rem;
    color: #b45309;
    text-decoration: underline;
  }
</style>