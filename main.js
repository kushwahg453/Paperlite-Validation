document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.querySelector('#searchInput');
    const searchButton = document.querySelector('#searchButton');
    const filters = document.querySelectorAll('.filter-option input[type="checkbox"]');
    const clearFiltersButton = document.getElementById('clearFilters');
    const scholarshipContainer = document.querySelector('.scholarships-grid');

    let scholarshipsData = [];
    let filteredScholarshipsData = [];

    const validCategories = ['B.Tech', 'M.Tech', 'MBA', 'BCA', 'MCA', 'Postgraduate', 'PhD', 'NEET'];

    // Fetch scholarships data
    function fetchScholarships() {
        fetch('data.json')
            .then(response => response.json())
            .then(data => {
                scholarshipsData = data.filter(scholarship =>
                    scholarship.country === 'India' && validCategories.includes(scholarship.category)
                );
                filteredScholarshipsData = scholarshipsData;
                displayScholarships(filteredScholarshipsData);
            })
            .catch(error => console.error("Error fetching scholarships data: ", error));
    }

    function displayScholarships(scholarships) {
        scholarshipContainer.innerHTML = '';
        scholarships.forEach(scholarship => {
            const card = createScholarshipCard(scholarship);
            scholarshipContainer.appendChild(card);
        });
    }

    function createScholarshipCard(scholarship) {
        const card = document.createElement('div');
        card.classList.add('scholarship-card');

        const amountInINR = scholarship.amount + ' ' + scholarship.currency;

        const status = getScholarshipStatus(scholarship.deadline);
        card.innerHTML = `
            <div class="card-header">
                <h3>${scholarship.title}</h3>
                <span class="status-badge ${status.class}">${status.text}</span>
            </div>
            <div class="card-body">
                <p><strong>Provider:</strong> ${scholarship.provider}</p>
                <p><strong>Amount:</strong> ${amountInINR}</p>
                <p><strong>Deadline:</strong> ${scholarship.deadline}</p>
                <p><strong>Description:</strong> ${scholarship.description}</p>
                <p><strong>Eligibility:</strong></p>
                <ul>
                    ${scholarship.eligibility.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="card-footer">
                <a href="${scholarship.applyLink}" target="_blank">
                    <button class="apply-btn">Apply Now</button>
                </a>
            </div>
        `;
        return card;
    }

    function getScholarshipStatus(deadline) {
        const currentDate = new Date();
        const deadlineDate = new Date(deadline);

        if (currentDate < deadlineDate) {
            return { text: 'Ongoing', class: 'status-ongoing' };
        } else {
            return { text: 'Expired', class: 'status-expired' };
        }
    }

    // Event Listeners for category filters
    filters.forEach(filter => {
        filter.addEventListener('change', () => {
            const selectedCategories = Array.from(filters)
                .filter(filter => filter.checked)
                .map(filter => filter.value);

            // Filter scholarships based on selected categories
            filteredScholarshipsData = scholarshipsData.filter(scholarship =>
                selectedCategories.length === 0 || selectedCategories.includes(scholarship.category)
            );

            // Display filtered scholarships
            displayScholarships(filteredScholarshipsData);
        });
    });

    // Event listener for search functionality
    searchButton.addEventListener('click', () => {
        const query = searchInput.value.toLowerCase();
        const filteredScholarships = filteredScholarshipsData.filter(scholarship =>
            scholarship.title.toLowerCase().includes(query) ||
            scholarship.description.toLowerCase().includes(query)
        );
        displayScholarships(filteredScholarships);
    });

    // Event listener for clearing filters
    clearFiltersButton.addEventListener('click', () => {
        filters.forEach(filter => filter.checked = false);
        filteredScholarshipsData = scholarshipsData;
        displayScholarships(filteredScholarshipsData);
    });

    // Initial call to fetch data
    fetchScholarships();
});
