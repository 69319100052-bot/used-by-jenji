document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    // ปิดเมนูมือถืออัตโนมัติเมื่อคลิกลิงก์
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.replace('fa-xmark', 'fa-bars');
        });
    });

    // 2. Sticky Navbar Shadow on Scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Category Pills Filter & Scroll to Products
    const catButtons = document.querySelectorAll('.cat-btn');
    const productCards = document.querySelectorAll('.product-card');

    catButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // เปลี่ยนสถานะ Active ของปุ่ม
            catButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // กรองการแสดงผลการ์ดสินค้าทั้ง 3 ชิ้นตามหมวดหมู่
            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all') {
                    card.style.display = 'flex';
                } else if (filterValue === 'tops' && cardCategory === 'dresses') {
                    // เซ็ต product-03 รวมทั้ง Dresses และ Tops
                    card.style.display = 'flex';
                } else if (filterValue === cardCategory) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });

            // เลื่อนลงไปดูสินค้าอย่างนุ่มนวล
            const productsSection = document.getElementById('products');
            productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // 4. Order Modal Interaction
    const orderModal = document.getElementById('order-modal');
    const modalClose = document.getElementById('modal-close');
    const modalProductName = document.getElementById('modal-product-name');
    const orderButtons = document.querySelectorAll('.order-btn');
    const modalChatBtns = document.querySelectorAll('#modal-chat-btn, #modal-ig-btn');

    orderButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.getAttribute('data-product');
            modalProductName.textContent = productName;
            orderModal.classList.add('active');
        });
    });

    // ปิด Modal เมื่อกดปุ่มกากบาท
    modalClose.addEventListener('click', () => {
        orderModal.classList.remove('active');
    });

    // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่อง
    orderModal.addEventListener('click', (e) => {
        if (e.target === orderModal) {
            orderModal.classList.remove('active');
        }
    });

    // ปิด Modal เมื่อกดปุ่มช่องทางแชท
    modalChatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            orderModal.classList.remove('active');
        });
    });
});