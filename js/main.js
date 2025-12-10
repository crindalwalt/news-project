/**
 * ===================================================================
 * File Name: main.js
 * Description: Main JavaScript file for the News Project
 * ==================================================================
 */

let button = document.querySelector("#mainButton");
button.addEventListener("click", () => {
  // proceed
  let xhr = new XMLHttpRequest();
  const method = "GET";
  const apiKey = "fd8d9cccc8b8444194fa5063b029bcee";
  const apiEndpoint = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;
  xhr.open(method, apiEndpoint);
  xhr.onprogress = () => {
    console.log("waiting for response ....");
  };

  xhr.onload = () => {
    console.log("data is loaded");
    let data = xhr.responseText;
    data = JSON.parse(data);
    let articles = data.articles;
    let newsHolder = document.querySelector(".newsHolder");
    articles.forEach((element) => {
      let newsBox = `
    <div class="news-card">
            <img src="${element.urlToImage}" alt="News thumbnail" class="news-card__image">
            <div class="news-card__content">
            <h2 class="news-card__title">${element.title}</h2>
            <p class="news-card__description">${element.description}</p>
            <a href="${element.url}" class="news-card__link">Read More →</a>
            </div>
        </div>`;

      newsHolder.innerHTML += newsBox;
    });
    
    console.log();
  };
  xhr.send();
});
