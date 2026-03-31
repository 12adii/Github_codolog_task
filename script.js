let tableBody = document.querySelector("#dataTable tbody");

tableBody.innerHTML = "<tr><td colspan='3'>Loading...</td></tr>";

fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
        tableBody.innerHTML = "";

        data.forEach(user => {
            let row = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    })
    .catch(error => {
        tableBody.innerHTML = "<tr><td colspan='3'>Failed to load data</td></tr>";
    });