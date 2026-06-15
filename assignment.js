// Global variable to store the fetched data
let commentsData = [];

// Function to fetch data from the API
async function fetchData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        const data = await response.json();

        commentsData = data;
        renderTable(commentsData); // Display all 500 records initially
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

// Function to render the table rows based on the provided data array
function renderTable(data) {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = ''; // Clear existing rows

    data.forEach(item => {
        const row = document.createElement('tr');

        const postIdCell = document.createElement('td');
        postIdCell.textContent = item.postId;
        row.appendChild(postIdCell);

        const idCell = document.createElement('td');
        idCell.textContent = item.id;
        row.appendChild(idCell);

        const nameCell = document.createElement('td');
        nameCell.textContent = item.name;
        row.appendChild(nameCell);

        const emailCell = document.createElement('td');
        emailCell.textContent = item.email;
        row.appendChild(emailCell);

        const bodyCell = document.createElement('td');
        bodyCell.textContent = item.body;
        row.appendChild(bodyCell);

        tableBody.appendChild(row);
    });
}

// Filter the table by the Name AND Email columns
document.getElementById('searchInput').addEventListener('input', function (event) {

    // .trim() removes accidental spaces at the beginning or end of your typing
    const searchTerm = event.target.value.toLowerCase().trim();

    const filteredData = commentsData.filter(item => {
        // Safely grab the name and email, convert to lowercase
        const itemName = item.name ? item.name.toLowerCase() : "";
        const itemEmail = item.email ? item.email.toLowerCase() : "";

        // Check if the search term is inside the name OR the email
        const matchName = itemName.includes(searchTerm);
        const matchEmail = itemEmail.includes(searchTerm);

        // Return true if either matches!
        return matchName || matchEmail;
    });

    // Render the table with the filtered data
    renderTable(filteredData);
});

// Initialize the app
fetchData();