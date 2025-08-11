const accesKey ="vAYqxWfz8dTfsBM-phDKkmnaO1y1sdx9FmLWzdQ7xhw";

const formEl = document.querySelector("form")

const searchinputEl = document.getElementById("search-input")

const searchResultsEl = document.querySelector(".search-results")

const showmorebutton =document.getElementById("show-more-button")

let page = 1;

let inputData ="";

async function searchImages(){
          inputData = searchinputEl.value;
          const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accesKey}`;
         
          const response = await fetch(url);
          const data = await response.json();
          
          if(page === 1){
                    searchResultsEl.innerHTML = "";
          }

          const results = data.results;

          results.map((result)=>{
          const imageWrapper = document.createElement("div");
          imageWrapper.classList.add("search-result");

          const image =document.createElement("img");
          image.src = result.urls.small;
          image.alt = result.alt_description;

          const imageLink = document.createElement("a");
          imageLink.href = result.links.html;
          imageLink.target = "_blank";
          imageLink.textContent = result.alt_description;

          imageWrapper.appendChild(image);
          imageWrapper.appendChild(imageLink);
          searchResultsEl.appendChild(imageWrapper);
          });

          page++;

          if(page > 1){
                    showmorebutton.style.display = "block";
          }
}


formEl.addEventListener("submit", (event)=>{
          event.preventDefault();
          page = 1;
          searchImages();
});

showmorebutton.addEventListener("click", ()=>{
          searchImages();
});