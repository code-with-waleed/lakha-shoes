// ========== PRODUCT DATA ==========
const products = [
  { id: 1, name: 'Classic White Leather Sneaker', price: 5499, oldPrice: 7999, img: '672299948_18088146197583810_8028823624891738088_n.jpg', hover: '656025275_18016335608821763_5527544553500755927_n.jpg', colors: ['#fff','#1a1a1a'], rating: 4.8, reviews: 124, badge: 'sale', category: 'new' },
  { id: 2, name: 'Tan Brown Formal Oxford', price: 6999, oldPrice: 9999, img: '670269410_18077127335450293_7161476779507584400_n.jpg', hover: '475141335_17895176931140854_6641374317387906490_n.jpg', colors: ['#8B6914','#1a1a1a'], rating: 4.6, reviews: 89, badge: 'new', category: 'new' },
  { id: 3, name: 'Navy Blue Canvas Slip-On', price: 3499, oldPrice: null, img: '475115717_17895874911140854_1056528714486801153_n.jpg', hover: '656025275_18016335608821763_5527544553500755927_n.jpg', colors: ['#000080','#556B2F'], rating: 4.3, reviews: 56, badge: 'new', category: 'new' },
  { id: 4, name: 'Black Leather Loafers', price: 5999, oldPrice: 7499, img: '489636204_17904262047140854_3836100811892506504_n.jpg', hover: '475115717_17895874911140854_1056528714486801153_n.jpg', colors: ['#0a0a0a'], rating: 4.7, reviews: 98, badge: 'sale', category: 'new' },
  { id: 5, name: 'Brown Leather Sandals', price: 3999, oldPrice: 5499, img: '649215314_17885177937356040_3634028559844785988_n.jpg', hover: '498567695_17908088343140854_4014321981704779397_n.jpg', colors: ['#8B4513','#D2B48C'], rating: 4.4, reviews: 72, badge: 'sale', category: 'new' },
  { id: 6, name: 'White Mesh Running Shoes', price: 6499, oldPrice: 8999, img: '656340383_18170769973397774_8283922884031109400_n.jpg', hover: '670951427_17952623010126514_8497375242597238487_n.jpg', colors: ['#fff','#1a1a1a'], rating: 4.9, reviews: 156, badge: 'new', category: 'new' },
  { id: 7, name: 'Grey Suede Sneakers', price: 4999, oldPrice: 6499, img: '475141335_17895176931140854_6641374317387906490_n.jpg', hover: '672299948_18088146197583810_8028823624891738088_n.jpg', colors: ['#808080'], rating: 4.2, reviews: 38, badge: 'new', category: 'best' },
  { id: 8, name: 'Black Lace-Up Boots', price: 7999, oldPrice: 10999, img: '498567695_17908088343140854_4014321981704779397_n.jpg', hover: '656340383_18170769973397774_8283922884031109400_n.jpg', colors: ['#0a0a0a'], rating: 4.6, reviews: 67, badge: 'sale', category: 'best' },
  { id: 9, name: 'Navy Sports Slides', price: 1999, oldPrice: 2999, img: '649215314_17885177937356040_3634028559844785988_n.jpg', hover: '473617639_17893849914140854_7744569041829276639_n.jpg', colors: ['#000080','#1a1a1a'], rating: 4.1, reviews: 115, badge: 'sale', category: 'best' },
  { id: 10, name: 'Tan Leather Desert Boots', price: 5999, oldPrice: 7999, img: '670951427_17952623010126514_8497375242597238487_n.jpg', hover: '670269410_18077127335450293_7161476779507584400_n.jpg', colors: ['#D2B48C'], rating: 4.7, reviews: 91, badge: null, category: 'best' },
  { id: 11, name: 'All-Black High-Top Sneakers', price: 4499, oldPrice: 5999, img: '473617639_17893849914140854_7744569041829276639_n.jpg', hover: '475115717_17895874911140854_1056528714486801153_n.jpg', colors: ['#0a0a0a'], rating: 4.3, reviews: 47, badge: 'new', category: 'best' },
  { id: 12, name: 'White Slip-On Sneakers', price: 5499, oldPrice: 6999, img: '656025275_18016335608821763_5527544553500755927_n.jpg', hover: '672299948_18088146197583810_8028823624891738088_n.jpg', colors: ['#fff'], rating: 4.5, reviews: 83, badge: 'sale', category: 'best' },
];

// ========== RENDER PRODUCTS ==========
function renderProducts() {
  const bestContainer = document.getElementById('bestSellers');
  const bestItems = products.filter(p => p.category === 'best');
  bestContainer.innerHTML = bestItems.map(p => productHTML(p)).join('');
}

function productHTML(p) {
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const badgeHTML = p.badge ? `<span class="product-badge ${p.badge}">${p.badge}</span>` : '';
  const colorsHTML = p.colors.map((c, i) => `<span class="${i === 0 ? 'active' : ''}" style="background:${c}"></span>`).join('');

  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name}" />
        <img src="${p.hover}" alt="${p.name}" class="img-hover" />
        ${badgeHTML}
      </div>
      <div class="product-colors">${colorsHTML}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-rating"><span class="stars">${stars}</span><span class="count">(${p.reviews})</span></div>
    </div>
  `;
}

// ========== TOGGLE FUNCTIONS ==========
function toggleMobileMenu() {
  document.getElementById('nav').classList.toggle('open');
}

function closeAnnouncement() {
  document.getElementById('announcement').style.display = 'none';
}

// ========== CARDS STACK (GSAP) ==========
function initCardStack() {
  const cards = gsap.utils.toArray('.c-card');
  const lastIdx = cards.length - 1;

  const firstST = ScrollTrigger.create({ trigger: cards[1], start: 'center center' });
  const lastST = ScrollTrigger.create({ trigger: cards[lastIdx], start: 'center center' });

  cards.forEach((card, i) => {
    const scale = i === lastIdx ? 1 : 0.5;
    const scaleDown = gsap.to(card, { scale });

    ScrollTrigger.create({
      trigger: card,
      start: 'top top',
      end: () => lastST.start,
      pin: true,
      pinSpacing: false,
      scrub: 0.5,
      ease: 'none',
      animation: scaleDown,
      toggleActions: 'restart none none reverse'
    });
  });
}

// ========== CAROUSEL SCROLL ==========
function scrollCarousel(id, dir) {
  const el = document.getElementById(id);
  const amount = el.clientWidth * 0.7;
  el.scrollBy({ left: dir * amount, behavior: 'smooth' });
}

// ========== HEADER SCROLL ==========
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 40);
  lastScroll = window.scrollY;
});

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  initCardStack();
});
