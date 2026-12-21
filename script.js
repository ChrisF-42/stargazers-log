const starredList = document.querySelector("#starred");

async function showStarredRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("The repository data has an unexpected format.");
    }

    repositories.forEach(({ repository, starredOn }) => {
      if (typeof repository !== "string" || typeof starredOn !== "string") {
        throw new Error("A repository entry is missing its name or star date.");
      }

      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `https://github.com/${repository}`;
      link.textContent = repository;

      const date = document.createElement("time");
      date.dateTime = starredOn;
      date.textContent = `Starred ${starredOn}`;

      item.append(link, date);
      starredList.append(item);
    });
  } catch (error) {
    starredList.textContent = "Could not load starred repositories.";
    console.error("Unable to display starred repositories:", error);
  }
}

showStarredRepositories();
