// Fetsh Data Or Getting Info From Server.

fetch("./data.json")
    .then((result) => {
        let data = result.json();
        return data;
    }).then((data) => {
        setInfo(data)
    })

function setInfo(data) {
    // Set UserName
    document.querySelector(".side-menu .profile .info").innerHTML =
        `${data.userName} <span>${data.userJob}</span>`;

    // Set Job Title
    document.querySelector(".header .title").innerHTML =
        `Hello ${data.userName} 👋🏼,`;

    // Set Statistics Numbers
    let index = 0;
    document.querySelectorAll(".stats .num").forEach(stat => {
        stat.innerHTML = data.statistics[index].number;
        index++;
    });

    // Set Persentage
    index = 0;
    document.querySelectorAll(".stats .persentage span").forEach(per => {
        per.innerHTML = `<img src="${data.statistics[index].img}">${data.statistics[index].persentage}%`;
        per.classList.add(data.statistics[index].state)
        index++;
    });

    // Add Customers To The Table
    let customers = data.customersData;

    for (let i = 0; i < customers.length; i++) {

        // Creating Text Nodes(names, companies, phones, etc...)
        let name = document.createTextNode(customers[i].name);
        let company = document.createTextNode(customers[i].company);
        let phone = document.createTextNode(customers[i].phone);
        let email = document.createTextNode(customers[i].email);
        let country = document.createTextNode(customers[i].country);

        // Creating elements for the cells of the table
        let tr = document.createElement("tr");
        let nameTD = document.createElement("td");
        let companyTD = document.createElement("td");
        let phoneTD = document.createElement("td");
        let emailTD = document.createElement("td");
        let countryTD = document.createElement("td");
        let active = document.createElement("span");
        let activeTD = document.createElement("td");

        // inserting text into its own element
        nameTD.appendChild(name);
        companyTD.appendChild(company);
        phoneTD.appendChild(phone);
        emailTD.appendChild(email);
        countryTD.appendChild(country);
        activeTD.appendChild(active);

        // inserting element in the main row element
        tr.appendChild(nameTD);
        tr.appendChild(companyTD);
        tr.appendChild(phoneTD);
        tr.appendChild(emailTD);
        tr.appendChild(countryTD);
        tr.appendChild(activeTD)

        if (customers[i].isActive) {
            active.append("Active");
            tr.classList.add("active")
        } else {
            active.append("Inactive");
        }

        // sending the information row to the page
        document.querySelector("table tbody").appendChild(tr);
    }
}