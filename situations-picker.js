const situations = [
  "Agentic Commerce",
  "Payments Infrastructure",
  "Security Platform Compromise",
  "Open Weight Models",
  "Enterprise Inference",
];

const select = document.createElement("select");
select.setAttribute("aria-label", "Situations");
select.setAttribute("aria-description", "Selecting a situation opens its page.");
const prompt = new Option("Situations", "", true, true);
prompt.disabled = true;
select.add(prompt);

const servicesURL = new URL("./index.html", import.meta.url);
const services = new Option("Services", servicesURL.href);
services.disabled = !document.querySelector(".terminal-page").dataset.situation;
select.add(services);

for (const name of situations) {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  const url = new URL(`./situations/${slug}.html`, import.meta.url);
  const option = new Option(name, url.href);
  option.disabled = url.pathname === location.pathname;
  if (option.disabled) select.setAttribute("aria-description", `Current situation is ${name}. Select another page to navigate.`);
  select.add(option);
}
select.addEventListener("change", () => {
  const destination = select.value;
  // Keep the prompt usable when Back restores this document from memory.
  select.selectedIndex = 0;
  if (destination) location.assign(destination);
});
document.querySelector(".situations-picker").append(select);
