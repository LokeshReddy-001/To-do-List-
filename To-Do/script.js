
function AddTask(){
    const text = document.getElementById("input").value;
    document.getElementById("input").value = "";
    if(text !== ""){
        const Li = document.createElement("li");
        Li.innerText = text;
        Li.classList.add('ul');
        const list = document.querySelector(".List-Items ul");
        list.appendChild(Li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        Li.appendChild(span);
    }
    else{
        window.alert("Enter some task");
    }
    
}
const list = document.querySelector(".List-Items");
list.addEventListener("click",(e)=>{
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("completed");
    }
    else if(e.target.tagName==="SPAN"){
        e.target.parentElement.remove();
    }
},false);