const input=document.getElementById("textInput");
const paragraph=document.getElementById("mirrorText")
input.addEventListener("input",()=>{
    paragraph.textContent=input.value;
});