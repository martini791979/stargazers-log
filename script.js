const repositoryList = document.querySelector("#repositories");
const status = document.querySelector("#status");

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status}).`);
    }

    const repositories = await response.json();
    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository";

      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.repository;
      item.append(link);

      const description = document.createElement("p");
      description.textContent = repository.description;
      item.append(description);

      const date = document.createElement("time");
      date.dateTime = repository.starredAt;
      date.textContent = `Starred ${new Date(`${repository.starredAt}T00:00:00`).toLocaleDateString()}`;
      item.append(date);

      repositoryList.append(item);
    }

    status.textContent = repositories.length
      ? ""
      : "No starred repositories to show yet.";
  } catch (error) {
    status.textContent = `Unable to load starred repositories: ${error.message}`;
  }
}

loadRepositories();
