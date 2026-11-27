function selectElements() {
  // 1. Select by ID
  let a = document.getElementById("heading");
  a.innerHTML = "This is Written Using DOM ID Selector";

  // 2. Select by Class
    let b = document.getElementsByClassName("info");
    for (let i = 0; i < b.length; i++){
        b[i].style.backgroundColor = "black";
         b[i].style.color = "white";
    }

  // 3. Select by Tag Name
  let c = document.getElementsByTagName("p");
  c[1].style.color = "yellow";

  // 4. Select by Name
  let d = document.getElementsByName("gender");
  d[0].checked = true;

  // 5. querySelector
  let e = document.querySelector(".info");
  e.style.fontSize = "20px";

  // 6. querySelectorAll
  let f = document.querySelectorAll(".info");
  f.forEach(function (item) {
      item.style.border = "2px solid red";
  });

}
