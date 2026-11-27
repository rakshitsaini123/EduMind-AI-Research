const researchForm = document.getElementById("researchForm");
const researchQuery = document.getElementById("researchQuery");
const researchStatus = document.getElementById("researchStatus");
const researchResults = document.getElementById("researchResults");
const searchButton = document.getElementById("searchButton");
const sortOrder = document.getElementById("sortOrder");
const resultCount = document.getElementById("resultCount");

function safeDate(item) {
  const parts = item.published?.["date-parts"]?.[0] ||
                item["published-print"]?.["date-parts"]?.[0] ||
                item.created?.["date-parts"]?.[0];
  return parts ? parts.join("-") : "Date unavailable";
}
function renderPapers(items) {
  researchResults.replaceChildren();
  if (!items.length) {
    researchResults.innerHTML = '<div class="empty-state">No matching records found. Try a broader keyword.</div>';
    return;
  }
  items.forEach(item => {
    const title = item.title?.[0] || "Title unavailable";
    const authors = (item.author || []).slice(0, 5).map(a =>
      [a.given, a.family].filter(Boolean).join(" ") || a.name
    ).filter(Boolean).join(", ") || "Author information unavailable";
    const journal = item["container-title"]?.[0] || "Publication source unavailable";
    const abstract = item.abstract
      ? item.abstract.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 420)
      : "Abstract not supplied in this Crossref record.";
    const doiUrl = item.DOI ? `https://doi.org/${item.DOI}` : item.URL;
    const card = document.createElement("article");
    card.className = "paper-card";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const meta = document.createElement("p");
    meta.className = "paper-meta";
    meta.textContent = `${authors} · ${safeDate(item)}`;
    const journalLine = document.createElement("p");
    journalLine.className = "paper-meta";
    journalLine.textContent = journal;
    const abstractLine = document.createElement("p");
    abstractLine.className = "paper-abstract";
    abstractLine.textContent = abstract;
    card.append(heading, meta, journalLine, abstractLine);
    if (doiUrl) {
      const link = document.createElement("a");
      link.className = "paper-link";
      link.href = doiUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View publication ↗";
      card.appendChild(link);
    }
    researchResults.appendChild(card);
  });
}
async function searchResearch() {
  const topic = researchQuery.value.trim();
  if (!topic) {
    researchStatus.textContent = "Please enter a topic.";
    researchStatus.className = "status error";
    return;
  }
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
  researchStatus.className = "status";
  researchStatus.textContent = "Contacting Crossref...";
  researchResults.replaceChildren();
  const params = new URLSearchParams({
    query: topic,
    rows: resultCount.value,
    select: "DOI,title,author,published,published-print,created,container-title,abstract,URL,type"
  });
  if (sortOrder.value === "published") {
    params.set("sort", "published");
    params.set("order", "desc");
  }
  // For a published project, replace this with a project contact email if desired.
  params.set("mailto", "edumind-student-project@example.com");
  try {
    const response = await fetch(`https://api.crossref.org/works?${params.toString()}`);
    if (!response.ok) throw new Error(`Crossref returned status ${response.status}`);
    const data = await response.json();
    const items = data.message?.items || [];
    renderPapers(items);
    researchStatus.className = "status success";
    researchStatus.textContent = `${items.length} result(s) returned by Crossref for “${topic}”.`;
  } catch (error) {
    console.error(error);
    researchStatus.className = "status error";
    researchStatus.textContent = "Could not load research records. Check your internet connection and try again.";
  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Search papers";
  }
}
researchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchResearch();
});
