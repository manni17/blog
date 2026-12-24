/**
 * /blog category filters (site v4).
 *
 * Every essay on /blog belongs to exactly one of four editorial categories.
 * The /blog page (React) and the prerendered /blog HTML both read this file,
 * so the filter pills, live counts, and card labels always agree.
 *
 * The integration script (../integrate-drafts.mjs) appends new essays to
 * ESSAY_CATEGORIES below, between the markers.
 */

export const ALL_CATEGORY = { id: "all", label: "All" };

export const BLOG_CATEGORIES = [
  { id: "ai-systems-governance", label: "AI Systems & Governance" },
  { id: "product-strategy", label: "Product & Strategy" },
  { id: "b2b-partnerships", label: "B2B Partnerships" },
  { id: "leadership-community", label: "Leadership & Community" },
];

/** slug -> category id. Existing 13 essays first; integrated drafts follow. */
export const ESSAY_CATEGORIES = {
  // The Steller Story (series badges and order unchanged)
  "microservices-to-fat-controllers-agentic-pivot": "product-strategy",
  "plg-2-we-stopped-teaching-we-started-doing": "product-strategy",
  "the-complete-story": "product-strategy",
  // Operating notes · Agentic
  "what-belongs-in-agents-md": "ai-systems-governance",
  "the-agent-handover-protocol": "ai-systems-governance",
  "what-zero-full-time-developers-actually-requires": "ai-systems-governance",
  "when-fat-controllers-stop-working": "ai-systems-governance",
  "why-explicit-jobs-beat-invisible-events-for-ai": "ai-systems-governance",
  "the-economics-of-agent-operated-software": "ai-systems-governance",
  // Operating notes · Partnership / PLG
  "the-failure-first-onboarding": "b2b-partnerships",
  "202-accepted-is-a-product-decision": "b2b-partnerships",
  "idempotency-for-gift-card-apis": "b2b-partnerships",
  "doing-the-customers-work-before-they-ask": "b2b-partnerships",
  // v4-integrated:start
  "ai-agent-first-development-playbook": "ai-systems-governance",
  "ai-agent-first-project-setup": "ai-systems-governance",
  "ai-in-b2b-partnerships": "b2b-partnerships",
  "ai-shopping-agents-and-b2b-distribution": "b2b-partnerships",
  "building-a-classifieds-marketplace-in-sudan": "product-strategy",
  "canvas-n-coins-teaching-kids-pricing": "leadership-community",
  "dalil-mscca-ai-concierge": "leadership-community",
  "decision-locked-b2b-kickoff": "b2b-partnerships",
  "distribution-is-the-bottleneck": "b2b-partnerships",
  "from-idea-to-scale-non-technical-founder": "product-strategy",
  "my-strange-relationship-with-the-calculator": "leadership-community",
  "nothing-more-demanding-than-asking-how": "product-strategy",
  "the-binding-constraint": "product-strategy",
  "the-first-hour-test": "product-strategy",
  "the-founders-trap": "product-strategy",
  "the-token-price-lies": "ai-systems-governance",
  "when-ai-agents-build-bureaucracy": "ai-systems-governance",
  "when-ai-learns-corporate-survival": "ai-systems-governance",
  "why-managers-use-ai-better": "ai-systems-governance",
  // v4-integrated:end
};

export function categoryForSlug(slug) {
  return ESSAY_CATEGORIES[slug] ?? null;
}

export function categoryLabel(id) {
  if (id === ALL_CATEGORY.id) return ALL_CATEGORY.label;
  return BLOG_CATEGORIES.find((category) => category.id === id)?.label ?? "";
}

export function categoryByLabel(label) {
  const wanted = String(label ?? "").trim().toLowerCase();
  return BLOG_CATEGORIES.find((category) => category.label.toLowerCase() === wanted) ?? null;
}

/** Counts per category id, including "all". */
export function categoryCounts(slugs) {
  const counts = { all: 0 };
  for (const category of BLOG_CATEGORIES) counts[category.id] = 0;
  for (const slug of slugs) {
    counts.all += 1;
    const id = categoryForSlug(slug);
    if (id && id in counts) counts[id] += 1;
  }
  return counts;
}

/** Slugs that have no category yet (used by the build check). */
export function uncategorizedSlugs(slugs) {
  return slugs.filter((slug) => !categoryForSlug(slug));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** Prerendered filter bar. "All" is pressed; the client script makes the pills interactive. */
export function renderCategoryFiltersHtml(counts) {
  const pills = [ALL_CATEGORY, ...BLOG_CATEGORIES]
    .map((category) => {
      const pressed = category.id === ALL_CATEGORY.id ? "true" : "false";
      return `<button type="button" class="blog-filter" data-category="${escapeHtml(category.id)}" aria-pressed="${pressed}">${escapeHtml(category.label)} <span class="blog-filter-count">${counts[category.id] ?? 0}</span></button>`;
    })
    .join("\n          ");
  return `<div class="blog-filters" role="group" aria-label="Filter essays by category">
          <span class="blog-filters-label" aria-hidden="true">Filter</span>
          ${pills}
        </div>
        <p class="blog-filter-status" role="status" aria-live="polite">Showing all ${counts.all} essays</p>`;
}

/**
 * Progressive enhancement for the prerendered /blog page: filters cards by
 * data-category and keeps ?category=<id> in the address bar. Without JS the
 * full list stays visible.
 */
export const BLOG_FILTER_SCRIPT = `(function(){
  var bar=document.querySelector('.blog-filters');
  if(!bar)return;
  var pills=[].slice.call(bar.querySelectorAll('.blog-filter'));
  var cards=[].slice.call(document.querySelectorAll('.post-list [data-category]'));
  var status=document.querySelector('.blog-filter-status');
  var ids=pills.map(function(p){return p.getAttribute('data-category')});
  function apply(id,push){
    if(ids.indexOf(id)===-1)id='all';
    var shown=0;
    cards.forEach(function(card){
      var show=id==='all'||card.getAttribute('data-category')===id;
      card.hidden=!show;
      if(show)shown++;
    });
    pills.forEach(function(p){p.setAttribute('aria-pressed',p.getAttribute('data-category')===id?'true':'false')});
    if(status){
      var pill=pills.filter(function(p){return p.getAttribute('data-category')===id})[0];
      var label=pill?pill.childNodes[0].textContent.trim():'';
      status.textContent=id==='all'?('Showing all '+shown+' essays'):('Showing '+shown+' of '+cards.length+' essays in '+label);
    }
    if(push&&window.history&&history.replaceState){
      var url=new URL(window.location.href);
      if(id==='all')url.searchParams.delete('category');else url.searchParams.set('category',id);
      history.replaceState(null,'',url.pathname+url.search+url.hash);
    }
  }
  pills.forEach(function(p){p.addEventListener('click',function(){apply(p.getAttribute('data-category'),true)})});
  var initial='all';
  try{initial=new URL(window.location.href).searchParams.get('category')||'all'}catch(e){}
  apply(initial,false);
})();`;
