// let display = document.querySelector('#display');
// let first1 = document.querySelector(".first1");
// let firstbtn = document.querySelector("#firstbtn");
// let inp = document.querySelector("input");

// firstbtn.addEventListener("click", function () {

//     if (inp.value !== "") {
//         display.style.display = "block";

//         let div = document.createElement("div");
//         div.classList.add("display");

//         div.innerHTML = `
//             <span>${inp.value}</span>
//             <button class="edit">Edit</button>
//             <button class="del">Del</button>
//         `;

//         first1.appendChild(div); // sirf ye hi rakho

//         inp.value = "";
//     }
// });

first1.addEventListener("click", function (e) {
    if (e.target.classList.contains("del")) {
        let item = e.target.parentElement;
        item.remove();
    }
})


first1.addEventListener("click", function (e) {
    if (e.target.classList.contains("edit")) {
        let getitm = e.target.parentElement;
        let save = inp.value = getitm.firstElementChild.innerText;
    }

    firstbtn.addEventListener("click", function (ef) {
        console.log(ef);

    })
})