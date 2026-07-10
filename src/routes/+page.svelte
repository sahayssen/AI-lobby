<!--
@component
This is your page!
-->
<script>
  // Import all the news furniture components
  import ArticleHeader from '$lib/components/Article/ArticleHeader.svelte';
  import Image from '$lib/components/Media/Image.svelte';
  import RelatedLinks from '$lib/components/Article/RelatedLinks.svelte';
  import lobbyData from '$lib/data/lobby.json';
  import Card from '$lib/components/Data/Card.svelte';
  
  // Article metadata
  let headline = 'Become a force for good. Join our next class.';
  let byline = 'NYCity News Service';
  let pubDate = '2026-01-31';

  // Related stories
  const relatedStories = [
    {
      headline:
        "How America's top news organizations escape rigid publishing systems to design beautiful data-driven stories on deadline.",
      href: 'https://palewi.re/docs/coding-the-news/',
    },
    {
      headline:
        'How to install, configure and use Visual Studio Code, GitHub and Copilot',
      href: 'https://palewi.re/docs/coding-the-news/scripts/week-1/',
    },
    {
      headline: 'How to publish a website with Node.JS and GitHub Actions',
      href: 'https://palewi.re/docs/coding-the-news/scripts/week-2/',
    },
  ];

  const candidates = $derived(
    Array.from(
      new Map((lobbyData.results ?? []).map((candidate) => [candidate.candidate_id, candidate])).values()
    )
  );
</script>

<!-- This sets the page title in the browser tab -->
<svelte:head>
  <title>{headline} | How OpenAI's SuperPAC is Changing the 2026 Election</title>
  <meta
    name="description"
    content="At the Craig Newmark Graduate School of Journalism at the City University of New York, change is in our DNA. That comes of being born in 2006, as the digital revolution was transforming our profession in ways none of us could have imagined."
  />
</svelte:head>

<!-- Your page content goes here -->
<div class="container">
  <!-- Article Header: Headline, byline, and publication date -->
  <ArticleHeader {headline} {byline} {pubDate} />

  <!-- Lead Image: Animated gif of students at the journalism school -->
  <Image
    src="/head_pic/element5-digital-T9CXBZLUvic-unsplash.jpg"
    alt="The Craig Newmark Graduate School of Journalism is at 219 West 40th Street in Midtown Manhattan."
    caption="The Craig Newmark Graduate School of Journalism is at 219 West 40th Street in Midtown Manhattan."
    credit="Craig Newmark Graduate School of Journalism"
  />

  <section class="candidate-section" aria-label="Candidates">
    <h2>Candidates</h2>

    {#if candidates.length}
      <div class="candidate-grid">
        {#each candidates as candidate (candidate.candidate_id)}
          <Card
            cardClass={candidate.candidate_party === 'DEM'
              ? 'candidate-card--dem'
              : candidate.candidate_party === 'REP'
                ? 'candidate-card--rep'
                : ''}
          >
            <h3>{candidate.candidate_first_name} {candidate.candidate_last_name}</h3>
            <p>{candidate.candidate_party} · {candidate.candidate_office_state} {candidate.candidate_office_district}</p>
            <p>{candidate.committee?.name}</p>
            <p>
              {candidate.support_oppose_indicator === 'S'
                ? 'Support'
                : candidate.support_oppose_indicator === 'O'
                  ? 'Oppose'
                  : candidate.support_oppose_indicator}
            </p>
          </Card>
        {/each}
      </div>
    {:else}
      <p>No candidates were loaded.</p>
    {/if}
  </section>

  <!-- Related Stories: Links to other articles -->
  <RelatedLinks title="Related Stories" links={relatedStories} />
</div>

<style lang="scss">
  .candidate-section {
    margin: 2rem 0;

    h2 {
      margin: 0 0 1rem;
    }
  }

  .candidate-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1rem;
  }

  :global(.card.candidate-card--dem) {
    background: #e7f1ff;
    border-color: #b8d6ff;
  }

  :global(.card.candidate-card--rep) {
    background: #ffe9e9;
    border-color: #ffc4c4;
  }
</style>
