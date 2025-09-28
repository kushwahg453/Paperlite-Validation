export function createServiceCard(service) {
    return `
        <div class="service-card">
            <div class="service-icon">
                <img src="/icons/${service.icon}" alt="${service.title} icon">
            </div>
            <h3>${service.title}</h3>
            <p class="service-description">${service.description}</p>
            <ul class="feature-list">
                ${service.features.map(feature => `
                    <li>
                        <svg class="check-icon" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        ${feature}
                    </li>
                `).join('')}
            </ul>
            <button class="learn-more-btn">Learn More</button>
        </div>
    `;
}