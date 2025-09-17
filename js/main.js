// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- SHARED FUNCTIONALITY ---

    // 1. Active Navigation Link Highlighting
    const handleActiveNav = () => {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('nav .container a');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    };

    // --- DATA ---
    
    // Package data as an array of objects
    const packages = [
        { id: 'beach-paradise', name: 'Beach Paradise', destination: 'Maldives', durationDays: 7, basePrice: 65499, season: 'peak' },
        { id: 'european-tour', name: 'European Tour', destination: 'Paris, Rome', durationDays: 10, basePrice: 95299, season: 'peak' },
        { id: 'mountain-adventure', name: 'Mountain Adventure', destination: 'Nepal', durationDays: 12, basePrice: 72899, season: 'off-season' },
        { id: 'safari-experience', name: 'Safari Experience', destination: 'Kenya', durationDays: 8, basePrice: 55799, season: 'peak' },
        { id: 'cultural-journey', name: 'Cultural Journey', destination: 'Japan', durationDays: 9, basePrice: 70999, season: 'off-season' }
    ];

    // Gallery image data
    const galleryImages = [
        { thumb: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&h=800&fit=crop', title: 'Maldives', caption: 'Crystal clear waters and white sand beaches.' },
        { thumb: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200&h=800&fit=crop', title: 'Paris, France', caption: 'The iconic Eiffel Tower at sunset.' },
        { thumb: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&h=800&fit=crop', title: 'Nepal', caption: 'Majestic Himalayan mountain peaks.' },
        { thumb: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=1200&h=800&fit=crop', title: 'Kenya Safari', caption: 'Wildlife adventure in African savanna.' },
        { thumb: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&h=800&fit=crop', title: 'Japan', caption: 'Traditional temples and cherry blossoms.' },
        { thumb: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=400&h=250&fit=crop', large: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&h=800&fit=crop', title: 'Santorini, Greece', caption: 'White buildings and blue sea views.' }
    ];


    // --- PAGE-SPECIFIC LOGIC ---

    // 1. Packages Page Logic
    if (document.getElementById('packages-table-body')) {
        const tableBody = document.getElementById('packages-table-body');
        
        const calculateFinalPrice = (basePrice, season) => {
            let finalPrice = basePrice;
            // Apply a seasonal multiplier: +15% for peak, -10% for off-season
            switch (season) {
                case 'peak':
                    finalPrice *= 1.15; // 15% surcharge
                    break;
                case 'off-season':
                    finalPrice *= 0.90; // 10% discount
                    break;
            }
            return finalPrice;
        };

        const renderPackages = () => {
            let tableHTML = '';
            packages.forEach(pkg => {
                const finalPrice = calculateFinalPrice(pkg.basePrice, pkg.season);
                
                tableHTML += `
                    <tr>
                        <td>${pkg.name}</td>
                        <td>${pkg.destination}</td>
                        <td>${pkg.durationDays} Days</td>
                        <td>₹${pkg.basePrice.toLocaleString('en-IN')}</td>
                        <td>₹${Math.round(finalPrice).toLocaleString('en-IN')}</td>
                        <td><a href="booking.html?package=${pkg.id}" class="btn-book">Book Now</a></td>
                    </tr>
                `;
            });
            tableBody.innerHTML = tableHTML;
        };
        
        renderPackages();
    }

    // 2. Booking Page Logic
    if (document.getElementById('booking-form')) {
        const form = document.getElementById('booking-form');
        const packageSelect = document.getElementById('package-select');
        const checkInInput = document.getElementById('checkin-date');
        const checkOutInput = document.getElementById('checkout-date');
        const guestsInput = document.getElementById('guests-select');
        const promoCodeInput = document.getElementById('promo-code');
        const estimatedTotalDisplay = document.getElementById('estimated-total');
        const submitBtn = form.querySelector('button[type="submit"]');

        // Populate package dropdown dynamically
        packages.forEach(pkg => {
            const option = document.createElement('option');
            option.value = pkg.id;
            option.textContent = `${pkg.name} - ${pkg.destination}`;
            const urlParams = new URLSearchParams(window.location.search);
            if (pkg.id === urlParams.get('package')) {
                option.selected = true;
            }
            packageSelect.appendChild(option);
        });

        const calculatePriceEstimate = () => {
            const selectedPackageId = packageSelect.value;
            const checkInDate = new Date(checkInInput.value);
            const checkOutDate = new Date(checkOutInput.value);
            const guests = parseInt(guestsInput.value);
            const promoCode = promoCodeInput.value.trim().toUpperCase();

            if (!selectedPackageId || !checkInInput.value || !checkOutInput.value || checkOutDate <= checkInDate) {
                estimatedTotalDisplay.textContent = '₹ -';
                return;
            }

            const selectedPackage = packages.find(p => p.id === selectedPackageId);
            const nights = (checkOutDate - checkInDate) / (1000 * 60 * 60 * 24);
            const pricePerNight = selectedPackage.basePrice / selectedPackage.durationDays;
            
            let total = pricePerNight * nights;

            if (guests > 2) {
                total *= 1.20; // +20% surcharge for > 2 guests
            }

            if (promoCode === 'EARLYBIRD') {
                total *= 0.90; // -10% for promo code
            }

            estimatedTotalDisplay.textContent = `₹ ${Math.round(total).toLocaleString('en-IN')}`;
        };

        const validateForm = () => {
             const isPackageSelected = packageSelect.value !== "";
             const areDatesValid = checkInInput.value && checkOutInput.value && (new Date(checkOutInput.value) > new Date(checkInInput.value));
             
             submitBtn.disabled = !(isPackageSelected && areDatesValid);
        };

        form.addEventListener('input', () => {
            calculatePriceEstimate();
            validateForm();
        });
        
        // Initial state check
        calculatePriceEstimate();
        validateForm();
    }

    // 3. Gallery Page Logic
    if (document.getElementById('gallery-grid')) {
        const galleryGrid = document.getElementById('gallery-grid');
        const modal = document.getElementById('image-modal');
        const modalImg = document.getElementById('modal-image');
        const modalCaption = document.getElementById('modal-caption');
        const closeModalBtn = document.querySelector('.modal-close');
        const prevBtn = document.querySelector('.modal .prev');
        const nextBtn = document.querySelector('.modal .next');
        
        let currentImageIndex = 0;

        // Render gallery from data
        const renderGallery = () => {
            galleryGrid.innerHTML = galleryImages.map((img, index) => `
                <div class="gallery-item" data-index="${index}">
                    <img src="${img.thumb}" alt="${img.title}">
                    <div class="caption">
                        <h3>${img.title}</h3>
                        <p>${img.caption}</p>
                    </div>
                </div>
            `).join('');
        };

        const showImage = (index) => {
            const image = galleryImages[index];
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            modal.style.display = 'flex';
            modalImg.src = image.large;
            modalImg.alt = image.title;
            modalCaption.textContent = image.caption;
            currentImageIndex = index;
            
            // Highlight current thumbnail and scroll it into view
            galleryItems.forEach(item => item.classList.remove('highlight'));
            const activeItem = galleryItems[index];
            activeItem.classList.add('highlight');
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        };
        
        galleryGrid.addEventListener('click', (e) => {
            const galleryItem = e.target.closest('.gallery-item');
            if (galleryItem) {
                const index = parseInt(galleryItem.dataset.index, 10);
                showImage(index);
            }
        });
        
        const showNextImage = () => {
            currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
            showImage(currentImageIndex);
        };

        const showPrevImage = () => {
            currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
            showImage(currentImageIndex);
        };
        
        const closeModalHandler = () => {
            modal.style.display = 'none';
        };

        closeModalBtn.addEventListener('click', closeModalHandler);
        nextBtn.addEventListener('click', showNextImage);
        prevBtn.addEventListener('click', showPrevImage);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModalHandler();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (modal.style.display === 'flex') {
                if (e.key === 'ArrowRight') showNextImage();
                if (e.key === 'ArrowLeft') showPrevImage();
                if (e.key === 'Escape') closeModalHandler();
            }
        });

        renderGallery();
    }

    // --- INITIALIZATION ---
    handleActiveNav();

});