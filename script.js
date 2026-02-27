
function toggleMode(){
  document.body.classList.toggle("dark");
}

function filterProjects(category){
  const projects = document.querySelectorAll(".project");
  projects.forEach(project=>{
    if(category === "all"){
      project.classList.remove("hidden");
    } else {
      project.classList.toggle("hidden", !project.classList.contains(category));
    }
  });
}

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }
  });
},{threshold:0.2});

document.querySelectorAll(".fade-in").forEach(el=>{
  observer.observe(el);
});