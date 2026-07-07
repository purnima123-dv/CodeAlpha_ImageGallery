// DOM Elements
const filterButtons = document.querySelectorAll('.filter-buttons button');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

let currentIndex = 0;
// We store visible items in an array so the next/prev buttons skip hidden images
let visibleItems = Array.from(galleryItems); 

// --- Category Filtering ---
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // 1. Update active button class
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filterValue = button.getAttribute('data-filter');

    // 2. Filter images and update visibleItems array
    visibleItems = [];
    galleryItems.forEach(item => {
      if (filterValue === 'all' || item.classList.contains(filterValue)) {
        item.classList.remove('hide');
        visibleItems.push(item);
      } else {
        item.classList.add('hide');
      }
    });
  });
});

// --- Lightbox Functionality ---

// Open Lightbox
galleryItems.forEach(item => {
  item.addEventListener('click', (e) => {
    // Only open if the item is currently visible
    if (!item.classList.contains('hide')) {
      const imgSrc = item.querySelector('img').src;
      lightboxImg.src = imgSrc;
      lightbox.style.display = 'flex';
      
      // Update current index based on visible items
      currentIndex = visibleItems.indexOf(item);
    }
  });
});

// Close Lightbox
const closeLightbox = () => {
  lightbox.style.display = 'none';
};

closeBtn.addEventListener('click', closeLightbox);

// Close when clicking outside the image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Navigate Images
const showImage = (index) => {
  // Handle looping around the array
  if (index >= visibleItems.length) {
    currentIndex = 0;
  } else if (index < 0) {
    currentIndex = visibleItems.length - 1;
  } else {
    currentIndex = index;
  }
  
  const newImgSrc = visibleItems[currentIndex].querySelector('img').src;
  lightboxImg.src = newImgSrc;
};

nextBtn.addEventListener('click', () => showImage(currentIndex + 1));
prevBtn.addEventListener('click', () => showImage(currentIndex - 1));

// Keyboard Navigation Support
document.addEventListener('keydown', (e) => {
  if (lightbox.style.display === 'flex') {
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
    if (e.key === 'Escape') closeLightbox();
  }
});