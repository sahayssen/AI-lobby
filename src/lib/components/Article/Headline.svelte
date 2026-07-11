<!--
@component
Headline.svelte — A large serif h1 headline shared by ArticleHeader and DatabaseHeader.

Displays the provided text as a bold serif heading in the site dark color with
tight line-height. Font size steps up at the tablet breakpoint.

USAGE EXAMPLE:
<Headline text="City Council Approves New Budget" />
-->
<script>
  let {
    text = '', // The headline text to display
  } = $props();
</script>

{#if text}
  <h1 class="headline">{text}</h1>
{/if}

<style lang="scss">
  @use '../../styles' as *;

  .headline {
    font-family: "Geist Pixel", sans-serif;
    font-size: var(--font-size-5xl);
    font-weight: var(--font-weight-bold);
    line-height: var(--leading-tight);
    color: #2500f6;
    margin-bottom: var(--spacing-sm);
    margin-top: var(--spacing-sm);
    padding: 2rem;

    @include tablet {
      font-size: var(--font-size-6xl);
    }
  }

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz@9..40&family=Geist+Pixel&display=swap');

.dm-sans {
  font-family: "DM Sans", sans-serif;
  font-optical-sizing: auto;
  font-weight: 400;
  font-style: normal;
}


.geist-pixel {
  font-family: "Geist Pixel", sans-serif;
  font-optical-sizing: auto;
  font-weight: 400;
  font-style: normal;
  font-variation-settings:
    "ELSH" 0;
}

</style>
