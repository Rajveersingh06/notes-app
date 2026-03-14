function addNote(){

let input = document.getElementById("noteInput");
let noteText = input.value;

if(noteText === ""){
alert("Please write something");
return;
}

let li = document.createElement("li");
li.innerHTML = noteText + " <button onclick='deleteNote(this)'>Delete</button>";

document.getElementById("notesList").appendChild(li);

input.value = "";
}

function deleteNote(btn){
btn.parentElement.remove();
}