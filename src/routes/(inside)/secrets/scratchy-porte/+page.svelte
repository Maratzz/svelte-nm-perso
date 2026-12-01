<script lang="ts">
  import { goto } from "$app/navigation"
  import { UNLOCK_KEY, SCRATCHY_PASSWORD_SEGMENTS } from "$lib/utils"
  import key_left from "$lib/assets/inside-pages/key_left.webp"
  import key_right from "$lib/assets/inside-pages/key_right.webp"

  let values: string[] = Array(SCRATCHY_PASSWORD_SEGMENTS.length).fill("")
  let statuses: ("idle" | "correct" | "incorrect")[] = Array(SCRATCHY_PASSWORD_SEGMENTS.length).fill("idle")
  let submitted = false
  let errorMessage = ""
  let successMessage = ""

  function validate() {
    submitted = true
    errorMessage = ""
    successMessage = ""

    statuses = SCRATCHY_PASSWORD_SEGMENTS.map((segment, i) =>
      values[i].trim() === segment ? "correct" : "incorrect"
    )

    const wrongIndexes = statuses
      .map((s, i) => (s === "incorrect" ? i + 1 : null))
      .filter((n): n is number => n !== null)

    if (wrongIndexes.length === 0) {
      localStorage.setItem(UNLOCK_KEY, "1")

      successMessage = "La clé s'insère parfaitement dans la porte. Celle-ci s'ouvre avec un bruit très satisfaisant..."

      setTimeout(() => goto('/secrets/calendar'), 6000)
    } else {
      errorMessage = `La clé refuse de rentrer dans la serrure. Les sections suivantes ne sont pas tout à fait correctes: ${wrongIndexes.join(", ")}`
    }
  }
</script>

<div>
  <h1>Une porte qui nécessite une clé</h1>

  <p>Cette clé possède 11 dents qui forment la ligne de crête permettant d'activer les goupilles du cylindre de la serrure. Chacune de ces 11 dents semble pouvoir se régler à différentes hauteurs, en fonction des réponses que vous insérez dessus. Comment cet objet fonctionne-t-il réellement, c'est une question pour plus tard, mais en attendant vous vous mettez à l'ouvrage et manipulez les dents sur la tige métallique afin de trouver la bonne combinaison...</p>

  <p><b>Notes:</b></p>
  <p>S'il y a des mots, ils sont toujours en minuscules, et respectent les accents</p>
  <p>S'il y a des chiffres ou nombres, ils sont toujours à la suite, sans symboles/caractères qui pourraient les diviser. Par exemple 1km50 serait 150 dans sa case</p>

  <div class="key">

    <form on:submit|preventDefault={validate}>
    <img src={key_left} alt="un bout de clé" class="no-border rotate-left">
    {#each statuses as status, i}
      <input
        class={submitted ? status : "idle"}
        type="text"
        bind:value={values[i]}
        placeholder={`Dent ${i + 1}`}
        autocomplete="off"
        size="10"
      >
    {/each}
    <img src={key_right} alt="un bout de clé" class="no-border rotate-right">
    <button type="submit" disabled={successMessage !== ""}>
      {successMessage ? "La porte s'ouvre..." : "Insérer la clé"}
    </button>
    </form>
  </div>

  {#if errorMessage}
    <p class="error" role="alert">{errorMessage}</p>
  {:else if successMessage}
    <p class="success" role="status">{successMessage}</p>
  {/if}
</div>

<style>
  .key {
    display: flex;
    flex-flow: column nowrap;
    justify-content: center;
    align-items: center;
    margin-top: 100px;
  }

  button {
    margin-top: 50px;
  }

  img {
    width: fit-content;
  }

  .error, .success {
    margin-top: 20px;
  }

  .rotate-left {
    transform: rotate(90deg) scale(0.8);
    margin-bottom: 30px;
  }

  .rotate-right {
    transform: scale(0.8) rotate(90deg);
    margin-top: 50px;
  }

  form {
      display: flex;
      flex-direction: column;
      gap: 10px;
  }

  input {
      border: 2px solid #ccc;
      border-radius: 6px;
      font-size: 1rem;
      transition: border-color 0.2s;
  }

  input.correct {
      border-color: #22c55e;
      background: #f0fdf4;
  }

  input.incorrect {
      border-color: #ef4444;
      background: #fef2f2;
  }

  button {
      padding: 0.7rem;
      font-size: 1rem;
      border: none;
      border-radius: 6px;
      background: #9A95B4;
      color: black;
      cursor: pointer;
  }

  .error {
    color: red;
  }

  .success  {
    color: rgb(71, 192, 71);
  }
</style>