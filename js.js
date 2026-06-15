const input = document.getElementById('inp')
let text = document.querySelector(".texts")

function Add(){
    if(input.value == ""){
        alert("Please enter your Task")
    }else{
        let newelement = document.createElement("ul");
        newelement.innerHTML = `${input.value} <i class="deleteIcon">🗑️</i>`;
        text.appendChild(newelement);
        input.value = "";
        newelement.querySelector("i").addEventListener("click",remove);
        function remove(){
            newelement.remove()
        }
    }
}