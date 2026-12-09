fetch("./major.json")
  .then(response => response.json())
  .then(({ program, people }) => {
  
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;

    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div>
          <div class="d-flex flex-column m-1 p-1 border h-100" style="width: 100%; max-width: 250px;">
            <img src="${person.photo}" class="people" alt="${person.alt}">
            <div class="card-body">
              <p class="text-secondary">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a>
              ${person.control1 ? `<a href="${person.control1}" target="_blank">Контрольная 1</a>` : ''}
              ${person.control2 ? `<a href="${person.control2}" target="_blank">Контрольная 2</a>` : ''}
              <a href="${person.siteUrl}" target="_blank"><br>Ссылка на страницу</a>
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  // Если загрузить файл или обработать данные не удалось, выводим ошибку в консоль.
  .catch(error => console.error("Не удалось загрузить данные программы:", error));
