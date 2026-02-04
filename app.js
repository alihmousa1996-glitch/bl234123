// Global Variables
let bookings = [];
let vehicleCount = 0;
let currentEditId = null;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    loadBookings();
    updateDashboard();
    addVehicle(); // Add first vehicle by default
    calculateCosts();
    populateVehicleDatabase();
    
    // Set today's date as default
    document.getElementById('booking-date').valueAsDate = new Date();
    
    // Add event listeners for cost calculation
    document.getElementById('shipping-cost').addEventListener('input', calculateTotalCost);
    document.getElementById('port-fees').addEventListener('input', calculateTotalCost);
    document.getElementById('insurance-cost').addEventListener('input', calculateTotalCost);
    document.getElementById('other-fees').addEventListener('input', calculateTotalCost);
    
    // Form submission
    document.getElementById('booking-form').addEventListener('submit', saveBooking);
});

// Tab Switching
function switchTab(tabName) {
    // Remove active class from all tabs and panes
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.remove('active'));
    
    // Add active class to selected tab and pane
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
    
    // Update content if needed
    if (tabName === 'bookings') {
        displayBookings();
    } else if (tabName === 'dashboard') {
        updateDashboard();
    }
}

// Update Shipping Options
function updateShippingOptions() {
    const method = document.getElementById('shipping-method').value;
    const containerOptions = document.getElementById('container-options');
    
    if (method === 'container') {
        containerOptions.style.display = 'block';
    } else {
        containerOptions.style.display = 'none';
    }
}

// Add Vehicle
function addVehicle() {
    vehicleCount++;
    const container = document.getElementById('vehicles-container');
    
    const vehicleHTML = `
        <div class="vehicle-item" id="vehicle-${vehicleCount}">
            <div class="vehicle-header">
                <span class="vehicle-title">Vehicle ${vehicleCount}</span>
                <button type="button" class="btn-remove" onclick="removeVehicle(${vehicleCount})">Remove</button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>VIN Number</label>
                    <input type="text" class="vehicle-vin" placeholder="17-character VIN">
                </div>
                <div class="form-group">
                    <label>Year</label>
                    <input type="number" class="vehicle-year" placeholder="2024" min="1900" max="2030">
                </div>
                <div class="form-group">
                    <label>Make</label>
                    <input type="text" class="vehicle-make" placeholder="Toyota">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Model</label>
                    <input type="text" class="vehicle-model" placeholder="Camry">
                </div>
                <div class="form-group">
                    <label>Color</label>
                    <input type="text" class="vehicle-color" placeholder="Black">
                </div>
                <div class="form-group">
                    <label>Condition</label>
                    <select class="vehicle-condition">
                        <option value="running">Running</option>
                        <option value="non-running">Non-Running</option>
                        <option value="damaged">Damaged</option>
                    </select>
                </div>
            </div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', vehicleHTML);
}

// Remove Vehicle
function removeVehicle(id) {
    const vehicle = document.getElementById(`vehicle-${id}`);
    if (vehicle && document.querySelectorAll('.vehicle-item').length > 1) {
        vehicle.remove();
    } else {
        alert('You must have at least one vehicle!');
    }
}

// Get Vehicles from Form
function getVehicles() {
    const vehicles = [];
    document.querySelectorAll('.vehicle-item').forEach(item => {
        vehicles.push({
            vin: item.querySelector('.vehicle-vin').value,
            year: item.querySelector('.vehicle-year').value,
            make: item.querySelector('.vehicle-make').value,
            model: item.querySelector('.vehicle-model').value,
            color: item.querySelector('.vehicle-color').value,
            condition: item.querySelector('.vehicle-condition').value
        });
    });
    return vehicles;
}

// Calculate Total Cost
function calculateTotalCost() {
    const shipping = parseFloat(document.getElementById('shipping-cost').value) || 0;
    const port = parseFloat(document.getElementById('port-fees').value) || 0;
    const insurance = parseFloat(document.getElementById('insurance-cost').value) || 0;
    const other = parseFloat(document.getElementById('other-fees').value) || 0;
    
    const total = shipping + port + insurance + other;
    document.getElementById('total-cost').value = '$' + total.toFixed(2);
}

// Save Booking
function saveBooking(e) {
    e.preventDefault();
    
    const booking = {
        id: currentEditId || Date.now(),
        bookingNumber: document.getElementById('booking-number').value,
        bookingDate: document.getElementById('booking-date').value,
        shippingMethod: document.getElementById('shipping-method').value,
        containerSize: document.getElementById('container-size').value,
        containerType: document.getElementById('container-type').value,
        containerNumber: document.getElementById('container-number').value,
        customer: {
            name: document.getElementById('customer-name').value,
            email: document.getElementById('customer-email').value,
            phone: document.getElementById('customer-phone').value,
            address: document.getElementById('customer-address').value
        },
        route: {
            origin: document.getElementById('origin-port').value,
            destination: document.getElementById('destination-port').value,
            etd: document.getElementById('etd-date').value
        },
        vehicles: getVehicles(),
        costs: {
            shipping: parseFloat(document.getElementById('shipping-cost').value),
            port: parseFloat(document.getElementById('port-fees').value),
            insurance: parseFloat(document.getElementById('insurance-cost').value),
            other: parseFloat(document.getElementById('other-fees').value),
            total: parseFloat(document.getElementById('total-cost').value.replace('$', ''))
        },
        notes: document.getElementById('booking-notes').value,
        createdAt: currentEditId ? bookings.find(b => b.id === currentEditId).createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    if (currentEditId) {
        // Update existing
        const index = bookings.findIndex(b => b.id === currentEditId);
        bookings[index] = booking;
        currentEditId = null;
    } else {
        // Add new
        bookings.push(booking);
    }
    
    saveToStorage();
    alert('Booking saved successfully!');
    clearForm();
    updateDashboard();
    switchTab('bookings');
}

// Clear Form
function clearForm() {
    document.getElementById('booking-form').reset();
    document.getElementById('vehicles-container').innerHTML = '';
    vehicleCount = 0;
    addVehicle();
    currentEditId = null;
    document.getElementById('total-cost').value = '$0.00';
    updateShippingOptions();
}

// Load Bookings from Storage
function loadBookings() {
    const stored = localStorage.getItem('carShippingBookings');
    if (stored) {
        bookings = JSON.parse(stored);
    }
    displayBookings();
}

// Save to Storage
function saveToStorage() {
    localStorage.setItem('carShippingBookings', JSON.stringify(bookings));
}

// Display Bookings
function displayBookings() {
    const container = document.getElementById('bookings-list');
    
    if (bookings.length === 0) {
        container.innerHTML = '<p class="empty-state">No bookings yet. Create your first booking!</p>';
        return;
    }
    
    container.innerHTML = '';
    bookings.forEach(booking => {
        const card = createBookingCard(booking);
        container.appendChild(card);
    });
}

// Create Booking Card
function createBookingCard(booking) {
    const card = document.createElement('div');
    card.className = 'booking-card';
    
    const methodClass = booking.shippingMethod === 'container' ? 'container' : 'roro';
    const methodText = booking.shippingMethod === 'container' ? '📦 Container' : '🚢 RoRo';
    
    card.innerHTML = `
        <div class="booking-card-header">
            <div class="booking-number">${booking.bookingNumber}</div>
            <div class="booking-method ${methodClass}">${methodText}</div>
        </div>
        <div class="booking-info">
            <div class="booking-info-item">
                <span class="booking-info-label">Customer</span>
                <span class="booking-info-value">${booking.customer.name}</span>
            </div>
            <div class="booking-info-item">
                <span class="booking-info-label">Route</span>
                <span class="booking-info-value">${booking.route.origin} → ${booking.route.destination}</span>
            </div>
            <div class="booking-info-item">
                <span class="booking-info-label">Vehicles</span>
                <span class="booking-info-value">${booking.vehicles.length} vehicle(s)</span>
            </div>
            <div class="booking-info-item">
                <span class="booking-info-label">Total Cost</span>
                <span class="booking-info-value">$${booking.costs.total.toFixed(2)}</span>
            </div>
        </div>
        <div class="booking-actions">
            <button class="btn btn-info" onclick="viewBooking(${booking.id})">👁️ View Details</button>
            <button class="btn btn-warning" onclick="editBooking(${booking.id})">✏️ Edit</button>
            <button class="btn btn-success" onclick="generatePDF(${booking.id})">📄 PDF</button>
            <button class="btn btn-danger" onclick="deleteBooking(${booking.id})">🗑️ Delete</button>
        </div>
    `;
    
    return card;
}

// Filter Bookings
function filterBookings() {
    const searchTerm = document.getElementById('search-bookings').value.toLowerCase();
    const methodFilter = document.getElementById('filter-method').value;
    
    const filtered = bookings.filter(booking => {
        const matchesSearch = 
            booking.bookingNumber.toLowerCase().includes(searchTerm) ||
            booking.customer.name.toLowerCase().includes(searchTerm) ||
            booking.route.destination.toLowerCase().includes(searchTerm);
        
        const matchesMethod = !methodFilter || booking.shippingMethod === methodFilter;
        
        return matchesSearch && matchesMethod;
    });
    
    const container = document.getElementById('bookings-list');
    container.innerHTML = '';
    
    if (filtered.length === 0) {
        container.innerHTML = '<p class="empty-state">No bookings found matching your criteria.</p>';
        return;
    }
    
    filtered.forEach(booking => {
        const card = createBookingCard(booking);
        container.appendChild(card);
    });
}

// View Booking Details
function viewBooking(id) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;
    
    const modal = document.getElementById('booking-modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2>Booking Details: ${booking.bookingNumber}</h2>
        
        <div class="form-section">
            <h3>Booking Information</h3>
            <div class="booking-info">
                <div class="booking-info-item">
                    <span class="booking-info-label">Booking Date</span>
                    <span class="booking-info-value">${new Date(booking.bookingDate).toLocaleDateString()}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">Shipping Method</span>
                    <span class="booking-info-value">${booking.shippingMethod.toUpperCase()}</span>
                </div>
                ${booking.shippingMethod === 'container' ? `
                <div class="booking-info-item">
                    <span class="booking-info-label">Container Size</span>
                    <span class="booking-info-value">${booking.containerSize}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">Container Type</span>
                    <span class="booking-info-value">${booking.containerType.toUpperCase()}</span>
                </div>
                ` : ''}
            </div>
        </div>
        
        <div class="form-section">
            <h3>Customer Information</h3>
            <div class="booking-info">
                <div class="booking-info-item">
                    <span class="booking-info-label">Name</span>
                    <span class="booking-info-value">${booking.customer.name}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">Email</span>
                    <span class="booking-info-value">${booking.customer.email}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">Phone</span>
                    <span class="booking-info-value">${booking.customer.phone}</span>
                </div>
            </div>
        </div>
        
        <div class="form-section">
            <h3>Route</h3>
            <div class="booking-info">
                <div class="booking-info-item">
                    <span class="booking-info-label">Origin</span>
                    <span class="booking-info-value">${booking.route.origin}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">Destination</span>
                    <span class="booking-info-value">${booking.route.destination}</span>
                </div>
                <div class="booking-info-item">
                    <span class="booking-info-label">ETD</span>
                    <span class="booking-info-value">${booking.route.etd || 'Not set'}</span>
                </div>
            </div>
        </div>
        
        <div class="form-section">
            <h3>Vehicles (${booking.vehicles.length})</h3>
            ${booking.vehicles.map((v, i) => `
                <div class="vehicle-item">
                    <strong>Vehicle ${i + 1}</strong>
                    <div class="booking-info" style="margin-top: 10px;">
                        <div class="booking-info-item">
                            <span class="booking-info-label">VIN</span>
                            <span class="booking-info-value">${v.vin || 'N/A'}</span>
                        </div>
                        <div class="booking-info-item">
                            <span class="booking-info-label">Vehicle</span>
                            <span class="booking-info-value">${v.year} ${v.make} ${v.model}</span>
                        </div>
                        <div class="booking-info-item">
                            <span class="booking-info-label">Color</span>
                            <span class="booking-info-value">${v.color}</span>
                        </div>
                        <div class="booking-info-item">
                            <span class="booking-info-label">Condition</span>
                            <span class="booking-info-value">${v.condition}</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        
        <div class="form-section">
            <h3>Costs</h3>
            <div class="result-details">
                <div class="result-row">
                    <span>Shipping Cost:</span>
                    <span>$${booking.costs.shipping.toFixed(2)}</span>
                </div>
                <div class="result-row">
                    <span>Port Fees:</span>
                    <span>$${booking.costs.port.toFixed(2)}</span>
                </div>
                <div class="result-row">
                    <span>Insurance:</span>
                    <span>$${booking.costs.insurance.toFixed(2)}</span>
                </div>
                <div class="result-row">
                    <span>Other Fees:</span>
                    <span>$${booking.costs.other.toFixed(2)}</span>
                </div>
                <div class="result-row total">
                    <span>Total Cost:</span>
                    <span>$${booking.costs.total.toFixed(2)}</span>
                </div>
            </div>
        </div>
        
        ${booking.notes ? `
        <div class="form-section">
            <h3>Notes</h3>
            <p>${booking.notes}</p>
        </div>
        ` : ''}
    `;
    
    modal.style.display = 'block';
}

// Edit Booking
function editBooking(id) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;
    
    currentEditId = id;
    
    // Populate form
    document.getElementById('booking-number').value = booking.bookingNumber;
    document.getElementById('booking-date').value = booking.bookingDate;
    document.getElementById('shipping-method').value = booking.shippingMethod;
    document.getElementById('container-size').value = booking.containerSize;
    document.getElementById('container-type').value = booking.containerType;
    document.getElementById('container-number').value = booking.containerNumber;
    
    document.getElementById('customer-name').value = booking.customer.name;
    document.getElementById('customer-email').value = booking.customer.email;
    document.getElementById('customer-phone').value = booking.customer.phone;
    document.getElementById('customer-address').value = booking.customer.address;
    
    document.getElementById('origin-port').value = booking.route.origin;
    document.getElementById('destination-port').value = booking.route.destination;
    document.getElementById('etd-date').value = booking.route.etd;
    
    document.getElementById('shipping-cost').value = booking.costs.shipping;
    document.getElementById('port-fees').value = booking.costs.port;
    document.getElementById('insurance-cost').value = booking.costs.insurance;
    document.getElementById('other-fees').value = booking.costs.other;
    
    document.getElementById('booking-notes').value = booking.notes;
    
    // Clear and populate vehicles
    document.getElementById('vehicles-container').innerHTML = '';
    vehicleCount = 0;
    booking.vehicles.forEach(vehicle => {
        addVehicle();
        const lastVehicle = document.querySelectorAll('.vehicle-item')[vehicleCount - 1];
        lastVehicle.querySelector('.vehicle-vin').value = vehicle.vin;
        lastVehicle.querySelector('.vehicle-year').value = vehicle.year;
        lastVehicle.querySelector('.vehicle-make').value = vehicle.make;
        lastVehicle.querySelector('.vehicle-model').value = vehicle.model;
        lastVehicle.querySelector('.vehicle-color').value = vehicle.color;
        lastVehicle.querySelector('.vehicle-condition').value = vehicle.condition;
    });
    
    updateShippingOptions();
    calculateTotalCost();
    switchTab('new-booking');
}

// Delete Booking
function deleteBooking(id) {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    
    bookings = bookings.filter(b => b.id !== id);
    saveToStorage();
    displayBookings();
    updateDashboard();
}

// Generate PDF for Booking
function generatePDF(id) {
    const booking = bookings.find(b => b.id === id);
    if (!booking) return;
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Header
    doc.setFillColor(42, 82, 152);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.text('CAR SHIPPING BOOKING', 105, 20, { align: 'center' });
    doc.setFontSize(12);
    doc.text('Container & RoRo Logistics', 105, 30, { align: 'center' });
    
    // Reset text color
    doc.setTextColor(0, 0, 0);
    
    let yPos = 50;
    
    // Booking Info
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Booking Information', 20, yPos);
    yPos += 7;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Booking Number: ${booking.bookingNumber}`, 20, yPos);
    doc.text(`Date: ${new Date(booking.bookingDate).toLocaleDateString()}`, 120, yPos);
    yPos += 6;
    doc.text(`Method: ${booking.shippingMethod.toUpperCase()}`, 20, yPos);
    if (booking.shippingMethod === 'container') {
        doc.text(`Container: ${booking.containerSize} (${booking.containerType.toUpperCase()})`, 120, yPos);
    }
    yPos += 12;
    
    // Customer Info
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Customer Information', 20, yPos);
    yPos += 7;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Name: ${booking.customer.name}`, 20, yPos);
    yPos += 6;
    doc.text(`Email: ${booking.customer.email}`, 20, yPos);
    doc.text(`Phone: ${booking.customer.phone}`, 120, yPos);
    yPos += 12;
    
    // Route
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Shipping Route', 20, yPos);
    yPos += 7;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`From: ${booking.route.origin}`, 20, yPos);
    yPos += 6;
    doc.text(`To: ${booking.route.destination}`, 20, yPos);
    yPos += 12;
    
    // Vehicles Table
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Vehicles', 20, yPos);
    yPos += 5;
    
    const vehicleData = booking.vehicles.map((v, i) => [
        i + 1,
        v.vin || 'N/A',
        `${v.year} ${v.make} ${v.model}`,
        v.color,
        v.condition
    ]);
    
    doc.autoTable({
        startY: yPos,
        head: [['#', 'VIN', 'Vehicle', 'Color', 'Condition']],
        body: vehicleData,
        theme: 'grid',
        headStyles: { fillColor: [42, 82, 152] }
    });
    
    yPos = doc.lastAutoTable.finalY + 10;
    
    // Costs
    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('Cost Breakdown', 20, yPos);
    yPos += 7;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Shipping Cost:`, 20, yPos);
    doc.text(`$${booking.costs.shipping.toFixed(2)}`, 170, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`Port Fees:`, 20, yPos);
    doc.text(`$${booking.costs.port.toFixed(2)}`, 170, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`Insurance:`, 20, yPos);
    doc.text(`$${booking.costs.insurance.toFixed(2)}`, 170, yPos, { align: 'right' });
    yPos += 6;
    doc.text(`Other Fees:`, 20, yPos);
    doc.text(`$${booking.costs.other.toFixed(2)}`, 170, yPos, { align: 'right' });
    yPos += 8;
    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text(`TOTAL:`, 20, yPos);
    doc.text(`$${booking.costs.total.toFixed(2)}`, 170, yPos, { align: 'right' });
    
    // Footer
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(128, 128, 128);
    doc.text('Generated by Car Shipping Manager', 105, 285, { align: 'center' });
    
    doc.save(`Booking_${booking.bookingNumber}.pdf`);
}

// Generate Booking PDF (from form)
function generateBookingPDF() {
    // First save the booking
    const form = document.getElementById('booking-form');
    if (!form.checkValidity()) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Trigger save
    saveBooking(new Event('submit'));
    
    // Then generate PDF for the last booking
    if (bookings.length > 0) {
        const lastBooking = bookings[bookings.length - 1];
        generatePDF(lastBooking.id);
    }
}

// Close Modal
function closeModal() {
    document.getElementById('booking-modal').style.display = 'none';
}

// Click outside modal to close
window.onclick = function(event) {
    const modal = document.getElementById('booking-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Update Dashboard
function updateDashboard() {
    // Update counts
    document.getElementById('total-bookings').textContent = bookings.length;
    document.getElementById('booking-count').textContent = bookings.length;
    
    const totalVehicles = bookings.reduce((sum, b) => sum + b.vehicles.length, 0);
    document.getElementById('total-vehicles').textContent = totalVehicles;
    
    const roroCount = bookings.filter(b => b.shippingMethod === 'roro').length;
    document.getElementById('roro-count').textContent = roroCount;
    
    const containerCount = bookings.filter(b => b.shippingMethod === 'container').length;
    document.getElementById('container-count').textContent = containerCount;
    
    // Calculate average cost
    if (bookings.length > 0) {
        const avgCost = bookings.reduce((sum, b) => sum + b.costs.total, 0) / bookings.length;
        document.getElementById('avg-cost').textContent = '$' + avgCost.toFixed(2);
    } else {
        document.getElementById('avg-cost').textContent = '$0';
    }
    
    // Most used method
    if (roroCount > containerCount) {
        document.getElementById('most-used-method').textContent = '🚢 RoRo';
    } else if (containerCount > roroCount) {
        document.getElementById('most-used-method').textContent = '📦 Container';
    } else {
        document.getElementById('most-used-method').textContent = 'N/A';
    }
    
    // Popular destination
    if (bookings.length > 0) {
        const destinations = {};
        bookings.forEach(b => {
            destinations[b.route.destination] = (destinations[b.route.destination] || 0) + 1;
        });
        const popular = Object.keys(destinations).reduce((a, b) => 
            destinations[a] > destinations[b] ? a : b
        );
        document.getElementById('popular-destination').textContent = popular;
    }
    
    // Recent bookings
    const recentContainer = document.getElementById('recent-bookings');
    if (bookings.length === 0) {
        recentContainer.innerHTML = '<p class="empty-state">No bookings yet. Create your first booking!</p>';
    } else {
        const recent = bookings.slice(-5).reverse();
        recentContainer.innerHTML = recent.map(b => `
            <div class="recent-item">
                <div class="recent-item-header">
                    <span class="recent-item-title">${b.bookingNumber}</span>
                    <span>${b.shippingMethod === 'container' ? '📦' : '🚢'}</span>
                </div>
                <div class="recent-item-details">
                    ${b.customer.name} • ${b.route.destination} • ${b.vehicles.length} vehicle(s) • $${b.costs.total.toFixed(2)}
                </div>
            </div>
        `).join('');
    }
}

// Cost Calculator
function calculateCosts() {
    const numVehicles = parseInt(document.getElementById('calc-vehicles').value) || 1;
    const origin = document.getElementById('calc-origin').value;
    const destination = document.getElementById('calc-destination').value;
    
    // Base rates (simplified pricing model)
    const roroRates = {
        'us-east': { 'west-africa': 1200, 'south-africa': 1500, 'europe': 800, 'middle-east': 1400, 'asia': 1800 },
        'us-west': { 'west-africa': 1800, 'south-africa': 2000, 'europe': 1400, 'middle-east': 1600, 'asia': 1200 },
        'canada': { 'west-africa': 1300, 'south-africa': 1600, 'europe': 700, 'middle-east': 1500, 'asia': 1700 }
    };
    
    const containerRates = {
        'us-east': { 'west-africa': 2000, 'south-africa': 2500, 'europe': 1500, 'middle-east': 2200, 'asia': 2800 },
        'us-west': { 'west-africa': 2800, 'south-africa': 3000, 'europe': 2200, 'middle-east': 2500, 'asia': 1800 },
        'canada': { 'west-africa': 2100, 'south-africa': 2600, 'europe': 1400, 'middle-east': 2300, 'asia': 2700 }
    };
    
    // RoRo Calculation
    const roroBase = roroRates[origin][destination] * numVehicles;
    const roroPort = 150 * numVehicles;
    const roroDoc = 100;
    const roroTotal = roroBase + roroPort + roroDoc;
    
    document.getElementById('roro-base').textContent = '$' + roroBase.toFixed(2);
    document.getElementById('roro-port').textContent = '$' + roroPort.toFixed(2);
    document.getElementById('roro-doc').textContent = '$' + roroDoc.toFixed(2);
    document.getElementById('roro-total').textContent = '$' + roroTotal.toFixed(2);
    
    // Container Calculation
    let containerSize = '20ft';
    if (numVehicles >= 3) containerSize = '40ft';
    if (numVehicles >= 5) containerSize = '45ft';
    
    const containerBase = containerRates[origin][destination];
    const containerPort = 300;
    const containerDoc = 150;
    const containerTotal = containerBase + containerPort + containerDoc;
    
    document.getElementById('container-size-calc').textContent = containerSize + ` (${numVehicles} vehicle${numVehicles > 1 ? 's' : ''})`;
    document.getElementById('container-base').textContent = '$' + containerBase.toFixed(2);
    document.getElementById('container-port').textContent = '$' + containerPort.toFixed(2);
    document.getElementById('container-doc').textContent = '$' + containerDoc.toFixed(2);
    document.getElementById('container-total').textContent = '$' + containerTotal.toFixed(2);
    
    // Recommendation
    const savings = containerTotal - roroTotal;
    const savingsPercent = ((savings / containerTotal) * 100).toFixed(0);
    
    let recommendation = '';
    if (roroTotal < containerTotal) {
        recommendation = `
            <p><strong>Recommended: 🚢 RoRo Shipping</strong></p>
            <p>RoRo is ${savingsPercent}% cheaper ($${savings.toFixed(2)} savings).</p>
            <p>Best for: Functional vehicles without personal items.</p>
        `;
    } else {
        recommendation = `
            <p><strong>Recommended: 📦 Container Shipping</strong></p>
            <p>Container provides better protection and allows personal items.</p>
            <p>Best for: Multiple vehicles, luxury cars, or non-functional vehicles.</p>
        `;
    }
    
    document.getElementById('recommendation-text').innerHTML = recommendation;
}

// Populate Vehicle Database
function populateVehicleDatabase() {
    const vehicles = [
        { make: 'Toyota', model: 'Camry', length: '192"', width: '72"', height: '57"', weight: '3,310 lbs' },
        { make: 'Honda', model: 'Accord', length: '192"', width: '73"', height: '57"', weight: '3,131 lbs' },
        { make: 'Ford', model: 'F-150', length: '231"', width: '80"', height: '77"', weight: '4,021 lbs' },
        { make: 'Chevrolet', model: 'Silverado', length: '231"', width: '81"', height: '75"', weight: '4,520 lbs' },
        { make: 'BMW', model: '3 Series', length: '185"', width: '71"', height: '56"', weight: '3,582 lbs' },
        { make: 'Mercedes-Benz', model: 'C-Class', length: '185"', width: '71"', height: '56"', weight: '3,627 lbs' },
        { make: 'Tesla', model: 'Model 3', length: '185"', width: '73"', height: '57"', weight: '3,862 lbs' },
        { make: 'Nissan', model: 'Altima', length: '192"', width: '72"', height: '57"', weight: '3,208 lbs' },
        { make: 'Mazda', model: 'CX-5', length: '179"', width: '72"', height: '65"', weight: '3,655 lbs' },
        { make: 'Hyundai', model: 'Sonata', length: '192"', width: '73"', height: '57"', weight: '3,247 lbs' }
    ];
    
    const container = document.querySelector('.vehicle-database');
    container.innerHTML = vehicles.map(v => `
        <div class="vehicle-db-card">
            <h4>${v.make} ${v.model}</h4>
            <div class="vehicle-specs">
                <div class="vehicle-spec">
                    <span class="vehicle-spec-label">Length:</span>
                    <span class="vehicle-spec-value">${v.length}</span>
                </div>
                <div class="vehicle-spec">
                    <span class="vehicle-spec-label">Width:</span>
                    <span class="vehicle-spec-value">${v.width}</span>
                </div>
                <div class="vehicle-spec">
                    <span class="vehicle-spec-label">Height:</span>
                    <span class="vehicle-spec-value">${v.height}</span>
                </div>
                <div class="vehicle-spec">
                    <span class="vehicle-spec-label">Weight:</span>
                    <span class="vehicle-spec-value">${v.weight}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Export Data
function exportData() {
    const dataStr = JSON.stringify(bookings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `car-shipping-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

// Import Data
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const data = JSON.parse(e.target.result);
                if (confirm(`Import ${data.length} bookings? This will replace existing data.`)) {
                    bookings = data;
                    saveToStorage();
                    displayBookings();
                    updateDashboard();
                    alert('Data imported successfully!');
                }
            } catch (error) {
                alert('Error importing data. Please check the file format.');
            }
        };
        reader.readAsText(file);
    };
    input.click();
}
