import fs from "node:fs";
import path from "node:path";

const apiUrl = "https://api.open.fec.gov/v1/schedules/schedule_e/?candidate_office=H&candidate_office=S&committee_id=C00916692&committee_id=C00923417&support_oppose_indicator=S&support_oppose_indicator=O&per_page=100&sort=-expenditure_date&sort_hide_null=false&sort_null_only=false&sort_nulls_last=false&api_key=vWyyWPdcGYgBCyd4qaGbuPQBwUjGPAGyXWJsHoOl";

const dataDir = path.join("src", "lib", "data");
fs.mkdirSync(dataDir, { recursive: true });

const fetchPage = async (page) => {
  const response = await fetch(`${apiUrl}&page=${page}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
};

const main = async () => {
  const firstPage = await fetchPage(1);
  const totalPages = firstPage.pagination?.pages ?? 1;
  const results = [...(firstPage.results ?? [])];

  for (let page = 2; page <= totalPages; page += 1) {
    const pageData = await fetchPage(page);
    results.push(...(pageData.results ?? []));
  }

  const data = {
    ...firstPage,
    results,
    pagination: {
      ...firstPage.pagination,
      pages: totalPages,
      per_page: 200,
    },
  };

    const outputPath = path.join(dataDir, "lobby.json");
    fs.writeFileSync(outputPath, JSON.stringify(data, null, 2));
    console.log(`Fetched ${results.length} records from the API.`);
    console.log("Saved to src/lib/data/lobby.json");
};

main().catch((error) => {
  console.error("Error fetching data:", error);
});