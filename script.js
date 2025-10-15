
let selectedProduct = null;

function selectProduct(button) {
    const card = button.closest('.product-card');
    const size = card.dataset.size;
    const price = parseInt(card.dataset.price);
    const selectedColorInput = card.querySelector('input[type="radio"]:checked');
    const color = selectedColorInput ? selectedColorInput.value : '';

    if (!color) {
        alert('Please select a color for this bottle.');
        return;
    }

    selectedProduct = { size, color, price };


    document.getElementById('selected-size').value = size;
    document.getElementById('selected-color').value = color;
    document.getElementById('base-price').value = price;

    const summary = document.getElementById('summary-content');
    summary.innerHTML = `
        <p><strong>Selected:</strong> ${size} bottle in ${color} (${price === 200 ? 'Standard' : price === 600 ? 'Large' : 'Extra Large'})</p>
        <p>Base Price: ₹${price}</p>
    `;

    document.querySelectorAll('.product-card').forEach(c => c.style.borderColor = '#e0e0e0');
    card.style.borderColor = '#4CAF50';

    updateTotal();
}

function updateTotal() {
    const quantityEl = document.getElementById('bottle-quantity');
    if (!quantityEl) return;
    const quantity = parseInt(quantityEl.value) || 1;
    const basePrice = parseInt(document.getElementById('base-price').value) || 0;
    const total = basePrice * quantity;
    const totalEl = document.getElementById('total-price');
    if (totalEl) {
        totalEl.textContent = `Total: ₹${total}`;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (navbar && window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else if (navbar) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });
    const quantityEl = document.getElementById('bottle-quantity');
    if (quantityEl) {
        quantityEl.addEventListener('input', updateTotal);
    }

    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('order-name').value;
            const email = document.getElementById('order-email').value;
            const size = document.getElementById('selected-size').value;
            const color = document.getElementById('selected-color').value;
            const quantity = document.getElementById('bottle-quantity').value;

            if (name && email && size && color && quantity > 0) {
                alert('Order submitted successfully!');
                window.location.href = 'order-submitted.html';
            } else {
                alert('Please select a product, fill in all fields, and choose quantity.');
            }
        });
    }
});