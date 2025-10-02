let v0 = document.getElementById("ent0ID");
let v1 = document.getElementById("ent1ID");
let v2 = document.getElementById("ent2ID");
let v3 = document.getElementById("ent3ID");

v0.addEventListener("focus", (event) =>{
  v0.value = "";
})

v0.addEventListener("input", (event) =>{
  document.getElementById("ent1ID").focus();
})

v1.addEventListener("focus", (event) =>{
  v1.value = "";
})

v1.addEventListener("input", (event) =>{
  document.getElementById("ent2ID").focus();
})

v2.addEventListener("focus", (event) =>{
  v2.value = "";
})

v2.addEventListener("input", (event) =>{
  document.getElementById("ent3ID").focus();
})

v3.addEventListener("focus", (event) =>{
  v3.value = "";
})