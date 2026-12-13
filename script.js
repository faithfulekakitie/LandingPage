const myProjects =[
    {
        title:"Responsive Personal Page",
        description:"My firstresponsive page, built with FLexbox, CSS Grid and HTML",
        category:"HTML and CSS",
        imageURL:"summer.webp",
        link:"#about"

},
{
    title:"User Story Writing Guide",
    description: "How I write user stories and acceptance criteria",
    category: "Business Analysis",
    imageURL: "download.jpg",
    link:"#skills"
},
{
    title: "Product Release Map",
    description: "Planning what is released now and what goes later",
    category: "Agile",
    imageURL: "summer.webp",
    link: "#skills"
}
];

console.table(myProjects);

const container = document.querySelector("#project-grid");

function renderProjects(list) {
    container.innerHTML ="";

    if (list.length === 0){
        container.innerHTML = `<p class= "no-results">No matching projects found. </p>`;
        return;
    }
    list.forEach((project) => {
        container.innerHTML += `
        <article class="card">
        <img src="${project.imageURL}" alt="${project.title}" class="card-img">
        <span class="badge">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" class="btn">View My Projects</a>
        </article>        
        `;
    });
}

renderProjects(myProjects);

const searchBox = document.querySelector("#search-input");

searchBox.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    console.log("Searching for:", query);

    const results = myProjects.filter((project) =>{
        return (
            project.title.toLowerCase().includes(query) ||
            project.category.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query)
        );
    });

    console.log("Matches found:", results.length);
    renderProjects(results);
});