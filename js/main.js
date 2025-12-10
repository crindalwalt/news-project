/**
 * ===================================================================
 * File Name: main.js
 * Description: Main JavaScript file for the News Project
 * ==================================================================
 */

let button = document.querySelector("#mainButton");
let loader = document.querySelector("#loadingState");
let emptyState = document.querySelector("#emptyState");
button.addEventListener("click", () => {
  // proceed



  let xhr = new XMLHttpRequest();
  const method = "GET";
  const apiKey = "fd8d9cccc8b8444194fa5063b029bcee";
  const apiEndpoint = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;
  xhr.open(method, apiEndpoint);
  xhr.onprogress = () => {
    console.log("waiting for response ....");

    
    loader.classList.remove("hidden");
  };

  xhr.onload = () => {
    loader.classList.add("hidden");
    console.log("data is loaded");
    let data = xhr.responseText;

    data = JSON.parse(data);

    let news = data.articles;
    console.log(news);
    
    let newsHolder = document.querySelector(".newsHolder");
    if(news.length === 0){
      emptyState.classList.remove("hidden");
      return;
    }else{
      emptyState.classList.add("hidden");
    }

    let index = 0;
    while(index < news.length){
      let element = news[index];

      let newsCard = `
         <article class="bg-white border-4 border-black retro-shadow-sm retro-shadow-hover transition-all duration-200 overflow-hidden flex flex-col">
                <!-- Image Container -->
                <div class="h-48 bg-gradient-to-br from-primary to-secondary overflow-hidden">
                    <img src="${element.urlToImage}" alt="News thumbnail" class="w-full h-full object-cover opacity-90">
                </div>
                
                <!-- Content -->
                <div class="p-6 flex-1 flex flex-col">
                    <!-- Category Badge -->
                    <div class="mb-3">
                        <span class="inline-block bg-primary text-white text-xs font-bold px-3 py-1 border-2 border-black">${element.source.name}</span>
                    </div>
                    
                    <!-- Title -->
                    <h3 class="text-xl font-bold text-black mb-3 line-clamp-2 hover:text-primary transition-colors">
                         ${element.title}
                    </h3>
                    
                    <!-- Description -->
                    <p class="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">
                        ${element.description}
                    </p>
                    
                    <!-- Footer -->
                    <div class="flex items-center justify-between pt-4 border-t-2 border-gray-200">
                        <div class="flex items-center space-x-2">
                            <div class="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                                <span class="text-white text-xs font-bold">AP</span>
                            </div>
                            <span class="text-sm font-medium text-gray-700">${element.author}</span>
                        </div>
                        <a href="${element.url}" target="_blank" class="text-primary hover:text-secondary font-bold text-sm uppercase flex items-center group">
                            Read
                            <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </article>
      `;


      newsHolder.innerHTML += newsCard;

      index++;
    }
  };
  xhr.send();
});


