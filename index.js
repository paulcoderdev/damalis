 
//  local storage handler has to be at the top so it can load before other functions 
 
const CART_KEY = "MY_CART";
const PRODUCTS_KEY = "MY_PRODUCTS";

function saveToStorage() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function loadFromStorage() {
    const storedCart = localStorage.getItem(CART_KEY);
    const storedProducts = localStorage.getItem(PRODUCTS_KEY);

    if (storedCart) {
        cart = JSON.parse(storedCart);
    }

    if (storedProducts) {
        const parsedProducts = JSON.parse(storedProducts);

        products.forEach(p => {
            const saved = parsedProducts.find(sp => sp.id === p.id);
            if (saved) {
                p.quantity = saved.quantity;
            }
        });
    }
}

    // this is the array for slider you can add to it and it dynamically diplays on the web page 
    const items = [
        { title: "Laptop Pro", description: "High-performance laptop", price: "$1200", icon: "./images/laptop.jpg" },
        { title: "Comfy style for her ", description: "Beautiful and comfortable", price: "$90", icon: "./images/her.jpg" },
        { title: "Wireless Headphones", description: "Noise-canceling sound", price: "$120", icon: "./images/headphone.jpg" },
        { title: "Comfy style for him", description: "Stylish and comfortable", price: "$90", icon: "./images/him.jpg" },
        { title: "Gaming Mouse", description: "Precision gaming accessory", price: "$69", icon: "./images/gaming mouse.jpg" },
        { title: "Tablet", description: "Portable touchscreen device", price: "$540", icon: "./images/tablet.jpg" },
        { title: "Keyboard", description: "Mechanical RGB keyboard", price: "$89", icon: "./images/keyboard.jpg" },
        { title: "Monitor", description: "4K Ultra HD display", price: "$350", icon: "./images/monitor.jpg" },
        { title: "Smartphone", description: "Latest flagship phone", price: "$1029", icon: "./images/smart phone.jpg" },
        { title: "Charger", description: "Fast wireless charger", price: "$29", icon: "./images/charger.jpg" },
        { title: "Webcam", description: "HD video conferencing", price: "$50", icon: "./images/webcam.jpg" },
        { title: "Speakers", description: "Bluetooth sound system", price: "$90", icon: "./images/speaker.jpg" },
    ];

    const feedContainer = document.getElementById('feed-container');
    const feed = document.getElementById('feed');
    let scrollSpeed = 3000; // Adjustable speed in ms
    let intervalId;
    let isMobile = window.innerWidth < 768;
    let numVisible = isMobile ? 2 : 4;
    let cardWidthPercent = isMobile ? 50 : 25;
    let numCards = numVisible + 1;

    // Function to create a card element
    function createCard(item) {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <div class="card-image">
                <img src="${item.icon}" alt="${item.title}" />
            </div>
            <div class="card-content">
                <h5>${item.title}</h5>
                <p>${item.description}</p>
                <div class="price">${item.price}</div>
            </div>
        `;

        return card;
    }

    // Initialize sliders 
    function initFeed() {
        feed.innerHTML = '';
        for (let i = 0; i < numCards; i++) {
            feed.appendChild(createCard(items[i]));
        }
        // Highlight the first card
        if (feed.firstElementChild) {
            feed.firstElementChild.classList.add('active');
        }
    }

    // Start scrolling
    function startScrolling() {
        intervalId = setInterval(() => {
            feed.style.transform = `translateX(-${cardWidthPercent}%)`;
            setTimeout(() => {
                const firstCard = feed.firstElementChild;
                if (!firstCard) return;
                feed.appendChild(firstCard);
                const firstItem = items.shift();
                items.push(firstItem);
                feed.style.transform = 'translateX(0)';
                feed.style.transition = 'none';
                if (feed.children[0]) {
                    feed.children[0].classList.add('active');
                }
                if (feed.children[1]) {
                    feed.children[1].classList.remove('active');
                }
                setTimeout(() => {
                    feed.style.transition = 'transform 1s ease-in-out';
                }, 10);
            }, 1000);
        }, scrollSpeed);
    }

    // Pause on hover
    feedContainer.addEventListener('mouseenter', () => {
        clearInterval(intervalId);
    });

    feedContainer.addEventListener('mouseleave', () => {
        startScrolling();
    });

    // Handle resize
    window.addEventListener('resize', () => {
        isMobile = window.innerWidth < 768;
        numVisible = isMobile ? 2 : 4;
        cardWidthPercent = isMobile ? 50 : 25;
        numCards = numVisible + 1;
        initFeed();
        if (intervalId) {
            clearInterval(intervalId);
            startScrolling();
        }
    });

    // Initialize
    initFeed();
    startScrolling();

// this array is for the product grid section, which is separate from the feed section. It includes a quantity property to track how many of each product the user has selected.    
    
    const products = [
        { id: 1, title: "Macbook", description: "High-performance laptop", price: "$2500", img: "./images/macbook.jpg", quantity: 0 },
        { id: 2, title: "Airpods", description: "Noise-canceling with active ANC", price: "$120", img: "./images/airpods.jpg", quantity: 0 },
        { id: 3, title: "Smart-watch", description: "Precision gaming accessory", price: "$69", img: "./images/smart-watch.jpg", quantity: 0 },
        { id: 4, title: "Power-bank", description: "Portable power bank", price: "$40", img: "./images/power-bank.jpg", quantity: 0 },
        { id: 5, title: "Fry pan", description: "Non-stick cooking pan", price: "$89", img: "./images/fry-pan.jpg", quantity: 0 },
        { id: 6, title: "Monitor", description: "4K Ultra HD display", price: "$550", img: "./images/monitor.jpg", quantity: 0 },
        { id: 7, title: "Smartphone", description: "Latest flagship phone", price: "$1029", img: "./images/smart phone.jpg", quantity: 0 },
        { id: 8, title: "Charger", description: "Fast wireless charger", price: "$29", img: "./images/charger.jpg", quantity: 0 },
        { id: 9, title: "Webcam", description: "HD video conferencing", price: "$50", img: "./images/webcam.jpg", quantity: 0 },
        { id: 10, title: "Speakers", description: "Bluetooth sound system", price: "$90", img: "./images/speaker.jpg", quantity: 0 },
        { id: 11, title: "iPhone", description: "Latest flagship phone", price: "$1200", img: "./images/iphone.jpg", quantity: 0 },
        { id: 12, title: "Nike new balance", description: "Latest athletic shoes", price: "$90", img: "./images/nike-new-balance.jpg", quantity: 0 },
        { id: 13, title: "Air fryer ", description: "Kenwood latest air fryer", price: "$130", img: "./images/air fryer.jpg", quantity: 0 },
        { id: 14, title: "Four cousins", description: "Exclusive series", price: "$20", img: "./images/four cousins.jpg", quantity: 0 },
        { id: 15, title: "Playstation 5", description: "Next-gen gaming console", price: "$850", img: "./images/playstation-5.jpg", quantity: 0 },
        { id: 16, title: "Nivea MEN ", description: "Dry impact for men", price: "$5", img: "./images/roll on.jpg", quantity: 0 },
        { id: 17, title: "I-Pad ", description: "IOS ipad latest GEN 12", price: "$400", img: "./images/tablet.jpg", quantity: 0 },
        { id: 18, title: "SONY Sound system ", description: "Hign bass and clear sound speakers ", price: "$1109", img: "./images/sound system.jpg", quantity: 0 },
        { id: 19, title: "LG Smart TV", description: "4K UHD Smart TV", price: "$450", img: "./images/smart TV.jpg", quantity: 0 },
        { id: 20, title: "Pampers ", description: "Diaper for babies", price: "$8.40", img: "./images/pampers.jpg", quantity: 0 },
        { id: 21, title: "Samsung AirPods ", description: "Wireless earbuds with active noise cancellation and immersive sound quality", price: "$40", img: "./images/samsung buds.jpg", quantity: 0 },
        { id: 22, title: "HP Pavilion Laptop", description: "Powerful laptop with Intel Core processor and long lasting battery life", price: "$850", img: "./images/hp laptop.jpg", quantity: 0 },
        { id: 23, title: "Samsung Smart TV", description: "55 inch Ultra HD smart television with crystal clear display", price: "$1200", img: "./images/samsung tv.jpg", quantity: 0 },
        { id: 24, title: "Canon DSLR Camera", description: "Professional digital camera for photography and video recording", price: "$950", img: "./images/canon camera.jpg", quantity: 0 },
        { id: 25, title: "Sun king soloar", description: "Solar panel for renewable energy", price: "$699", img: "./images/sunking.jpg", quantity: 0 },
        { id: 26, title: "Dell Gaming Monitor", description: "27 inch gaming monitor with high refresh rate and vivid colors", price: "$450", img: "./images/dell monitor.jpg", quantity: 0 },
        { id: 27, title: "JBL Bluetooth Speaker", description: "Portable speaker with deep bass and waterproof protection", price: "$180", img: "./images/jbl speaker.jpg", quantity: 0 },
        { id: 28, title: "Logitech Gaming Mouse", description: "High precision gaming mouse with customizable RGB lighting", price: "$75", img: "./images/gaming mouse2.jpg", quantity: 0 },
        { id: 29, title: "Nike Air Max", description: "Comfortable sneakers designed for sports and casual wear", price: "$220", img: "./images/nike shoes2.jpg", quantity: 0 },
        { id: 30, title: "Adidas Hoodie", description: "Soft cotton hoodie perfect for everyday fashion and comfort", price: "$95", img: "./images/hoodie.jpg", quantity: 0 },
        { id: 31, title: "Gucci Leather Bag", description: "Luxury leather handbag with premium finishing and elegant style", price: "$1450", img: "./images/gucci bag.jpg", quantity: 0 },
        { id: 32, title: "Rolex Wrist Watch", description: "Classic luxury wristwatch with stainless steel body and precision movement", price: "$3500", img: "./images/rolex.jpg", quantity: 0 },
        { id: 33, title: "iPhone 15 Pro", description: "Latest Apple smartphone with advanced camera and fast performance", price: "$1399", img: "./images/iphone 15.jpg", quantity: 0 },
        { id: 34, title: "Samsung Galaxy S24", description: "Premium Android smartphone with AMOLED display and fast charging", price: "$1250", img: "./images/galaxy 24.jpg", quantity: 0 },
        { id: 35, title: "Lenovo ThinkPad", description: "Reliable business laptop with durable build and smooth multitasking", price: "$980", img: "./images/thinkpad.jpg", quantity: 0 },
        { id: 36, title: "Asus ROG Laptop", description: "High performance gaming laptop with RTX graphics card", price: "$1750", img: "./images/rog laptop.jpg", quantity: 0 },
        { id: 37, title: "Beats Headphones", description: "Premium wireless headphones with rich bass and clear sound", price: "$310", img: "./images/beats.jpg", quantity: 0 },
        { id: 38, title: "MacBook Pro", description: "Apple laptop designed for creators and professional productivity", price: "$2400", img: "./images/macbook.jpg", quantity: 0 },
        { id: 39, title: "Xbox Series X", description: "Advanced gaming console with realistic graphics and fast loading", price: "$750", img: "./images/xbox.jpg", quantity: 0 },
        { id: 40, title: "Apple Watch Ultra", description: "Smartwatch with fitness tracking and premium titanium design", price: "$799", img: "./images/smart-watch.jpg", quantity: 0 },
        { id: 41, title: "Puma Running Shoes", description: "Lightweight running shoes with breathable fabric and soft cushioning", price: "$165", img: "./images/puma shoes.jpg", quantity: 0 },
        { id: 42, title: "LG Refrigerator", description: "Double door refrigerator with smart cooling technology", price: "$1400", img: "./images/fridge.jpg", quantity: 0 },
        { id: 43, title: "Panasonic Microwave", description: "Compact microwave oven for quick and efficient cooking", price: "$210", img: "./images/microwave.jpg", quantity: 0 },
        { id: 44, title: "Dyson Vacuum Cleaner", description: "Powerful cordless vacuum cleaner with advanced suction technology", price: "$680", img: "./images/vacuum.jpg", quantity: 0 },
        { id: 45, title: "KitchenAid Mixer", description: "Professional kitchen mixer with multiple attachments for versatile cooking", price: "$400", img: "./images/mixer.jpg", quantity: 0 },
    ];

    const productGrid = document.getElementById('product-grid');

    // Cart functionality
    let cart = [];
    function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            description: product.description,
            price: parseFloat(product.price.replace('$', '')),
            img: product.img,
            quantity: 1
        });
    }

    saveToStorage(); // optional extra safety
    updateCartUI();
}



    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        // Also reset the quantity on the product
        const product = products.find(p => p.id === productId);
        if (product) {
            product.quantity = 0;
        }
        updateCartUI();
    }

    function updateCartItemQuantity(productId, newQuantity) {
        const item = cart.find(item => item.id === productId);
        const product = products.find(p => p.id === productId);
        
        if (item && product) {
            if (newQuantity <= 0) {
                removeFromCart(productId);
            } else {
                item.quantity = newQuantity;
                product.quantity = newQuantity;
            }
            updateCartUI();
        }
    }

    function calculateCartTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.10;
        const shipping = subtotal > 0 ? 10 : 0;
        const total = subtotal + tax + shipping;

        return {
            subtotal: subtotal.toFixed(2),
            tax: tax.toFixed(2),
            shipping: shipping.toFixed(2),
            total: total.toFixed(2)
        };
    }

    function updateCartUI() {
        updateCartDropdown();
        updateFullCartPage();
        updateCartCount();
    }

    function updateCartCount() {
        const cartCount = document.getElementById('cart-count');
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        
        if (totalItems > 0) {
            cartCount.textContent = totalItems;
            cartCount.style.display = 'block';
        } else {
            cartCount.style.display = 'none';
        }
    }

    function updateCartDropdown() {
        const cartDropdownItems = document.getElementById('cart-dropdown-items');
        const dropdownTotal = document.getElementById('dropdown-total');
        const totals = calculateCartTotals();

        if (cart.length === 0) {
            cartDropdownItems.innerHTML = '<p class="cart-dropdown-empty">Your cart is empty</p>';
        } else {
            cartDropdownItems.innerHTML = cart.map(item => `
                <div class="cart-dropdown-item">
                    <img src="${item.img}" alt="${item.title}" class="cart-dropdown-item-image">
                    <div class="cart-dropdown-item-info">
                        <div class="cart-dropdown-item-title">${item.title}</div>
                        <div class="cart-dropdown-item-price">$${item.price.toFixed(2)}</div>
                        <div class="cart-dropdown-item-qty">Qty: ${item.quantity}</div>
                    </div>
                    <button class="cart-dropdown-remove" onclick="dropdownRemoveItem(${item.id})" title="Remove">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            `).join('');
        }

        dropdownTotal.textContent = `$${totals.total}`;
    }

    function updateFullCartPage() {
        const cartItemsContainer = document.getElementById('cart-items-container');
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-muted text-center py-5">Your cart is empty</p>';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.title}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-header">
                            <div>
                                <h6 class="cart-item-title">${item.title}</h6>
                                <p class="cart-item-description">${item.description}</p>
                            </div>
                            <button class="remove-btn" onclick="removeCartItem(${item.id})" title="Remove from cart">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                        <div class="cart-item-controls">
                            <span class="cart-item-price">$${item.price.toFixed(2)}</span>
                            <div class="cart-item-quantity ms-auto">
                                <button class="btn btn-sm btn-outline-secondary" onclick="decreaseCartQuantity(${item.id})">
                                    <i class="bi bi-dash"></i>
                                </button>
                                <span>${item.quantity}</span>
                                <button class="btn btn-sm btn-outline-secondary" onclick="increaseCartQuantity(${item.id})">
                                    <i class="bi bi-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="mt-2 fw-bold">
                            Subtotal: $${(item.price * item.quantity).toFixed(2)}
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // Update totals
        const totals = calculateCartTotals();
        document.getElementById('subtotal').textContent = `$${totals.subtotal}`;
        document.getElementById('tax').textContent = `$${totals.tax}`;
        document.getElementById('shipping').textContent = `$${totals.shipping}`;
        document.getElementById('total-amount').textContent = `$${totals.total}`;
    }

    // Global functions for cart operations
    window.removeCartItem = function(productId) {
        removeFromCart(productId);
        renderProducts(products);
    };

    window.dropdownRemoveItem = function(productId) {
        removeFromCart(productId);
        renderProducts(products);
    };

    window.increaseCartQuantity = function(productId) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            updateCartItemQuantity(productId, item.quantity + 1);
            renderProducts(products);
        }
    };

    window.decreaseCartQuantity = function(productId) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            updateCartItemQuantity(productId, item.quantity - 1);
            renderProducts(products);
        }
    };

    // Cart icon and dropdown functionality
    const cartIcon = document.getElementById('cart-icon');
    const cartDropdown = document.getElementById('cart-dropdown');
    const closeCartDropdown = document.getElementById('close-cart-dropdown');
    const checkoutBtn = document.getElementById('checkout-btn');
    const navbarCollapse = document.getElementById('navbarNav');
    const bsNavbarCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

    cartIcon.addEventListener('click', (e) => {
        e.preventDefault();
        cartDropdown.classList.toggle('show');
    });

    window.addEventListener('scroll', () => {
        if (window.innerWidth < 992 && navbarCollapse.classList.contains('show')) {
            bsNavbarCollapse.hide();
        }
    });

    closeCartDropdown.addEventListener('click', () => {
        cartDropdown.classList.remove('show');
    });

    checkoutBtn.addEventListener('click', () => {
        cartDropdown.classList.remove('show');
        document.querySelector('section').classList.add('d-none');
        document.getElementById('cart-page').classList.remove('d-none');
    });

    // Back to shop button
    document.getElementById('back-to-shop').addEventListener('click', () => {
        document.querySelector('section').classList.remove('d-none');
        document.getElementById('cart-page').classList.add('d-none');
    });

    // Checkout from full cart page
    document.getElementById('checkout-page-btn').addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // Show done message
        const originalText = this.textContent;
        this.textContent = '✓ Order Placed!';
        this.classList.add('btn-success');
        this.classList.remove('btn-primary');
        this.disabled = true;
        
        setTimeout(() => {
            // Clear cart
            cart = [];
            products.forEach(p => p.quantity = 0);
            
            // Reset button
            this.textContent = originalText;
            this.classList.remove('btn-success');
            this.classList.add('btn-primary');
            this.disabled = false;
            
            // Go back to shop
            document.querySelector('section').classList.remove('d-none');
            document.getElementById('cart-page').classList.add('d-none');
            
            // Update UI
            updateCartUI();
            renderProducts(products);
        }, 2000);
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.position-relative')) {
            cartDropdown.classList.remove('show');
        }
    });
    

    // this handles the creation of product card from the array 
    function createProductCard(product) {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-md-4 col-lg-3';

        const card = document.createElement('div');
        card.className = 'product-card card h-100 shadow-sm';

        card.innerHTML = `
            <img src="${product.img}" class="card-img-top" alt="${product.title}">
            <div class="card-body d-flex flex-column">
                <h5 class="card-title">${product.title}</h5>
                <p class="card-text text-muted mb-3">${product.description}</p>
                <div class="fw-bold mb-3">${product.price}</div>
                <div class="mt-auto d-flex justify-content-between align-items-center gap-2">
                    <button type="button" class="btn btn-outline-secondary btn-icon btn-decrease" aria-label="Decrease quantity">
                        <i class="bi bi-dash"></i>
                    </button>
                    <div class="quantity-display fs-5">${product.quantity}</div>
                    <button type="button" class="btn btn-outline-secondary btn-icon btn-increase" aria-label="Increase quantity">
                        <i class="bi bi-plus"></i>
                    </button>
                </div>
            </div>
        `;

        const qtyDisplay = card.querySelector('.quantity-display');
        const decreaseBtn = card.querySelector('.btn-decrease');
        const increaseBtn = card.querySelector('.btn-increase');

    //  this handle the changes to the quantity of products in cart
        function updateQuantity() {
    qtyDisplay.textContent = product.quantity;
    decreaseBtn.disabled = product.quantity === 0;

    const existing = cart.find(item => item.id === product.id);

    if (product.quantity > 0) {
        if (!existing) {
            addToCart(product);
        } else {
            existing.quantity = product.quantity;
        }
    } else {
        removeFromCart(product.id);
    }

    updateCartUI();
    saveToStorage();
}

        decreaseBtn.addEventListener('click', () => {
            if (product.quantity > 0) {
                product.quantity -= 1;
                updateQuantity();
            }
        });

        increaseBtn.addEventListener('click', () => {
            product.quantity += 1;
            updateQuantity();
        });

        updateQuantity();
        col.appendChild(card);
        return col;
    }

    function renderProducts(productsToRender = products) {
        productGrid.innerHTML = '';
        if (productsToRender.length === 0) {
            productGrid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">No products found</p></div>';
            return;
        }
        productsToRender.forEach(product => {
            productGrid.appendChild(createProductCard(product));
        });
    }

    // Search functionality
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    function performSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        if (searchTerm === '') {
            renderProducts(products);
        } else {
            const filteredProducts = products.filter(product => 
                product.title.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            renderProducts(filteredProducts);
        }
    }

    searchInput.addEventListener('keyup', performSearch);
    searchBtn.addEventListener('click', performSearch);

    loadFromStorage();
  renderProducts();
   updateCartUI();

