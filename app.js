* ==========================================================================
   DIY toolmate — Neighborhood Tool Co-op
   Original interactive rental platform with warm editorial UI,
   sidebar price filtering, project quick-filters, and 3+ day savings.
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'diy_toolmate_v2_unique';
  const PROTECTION_FEE = 49;
  const DELIVERY_FEE = 79;
  const MULTIDAY_DISCOUNT_DAYS = 3;
  const MULTIDAY_DISCOUNT_RATE = 0.10;

  const ICONS = {
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    mapPin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    shoppingBag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    shieldCheck: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    plusCircle: '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };

  function icon(name, opts = {}) {
    const strokeWidth = opts.strokeWidth || 2;
    const fill = opts.fill || 'none';
    const cls = opts.className ? `icon ${opts.className}` : 'icon';
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatINR(num) {
    return Number(num || 0).toLocaleString('en-IN');
  }

  function todayPlus(days) {
    const d = new Date();
    d.setDate(d.getDate() + days);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function fallbackToolImage(title) {
    const label = escapeHtml((title || 'DIY Tool').slice(0, 26));
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f6f4ef"/><stop offset="100%" stop-color="#e3ddd2"/></linearGradient></defs>
      <rect width="800" height="500" fill="url(#g)"/>
      <circle cx="400" cy="215" r="54" fill="rgba(217,79,33,0.12)" stroke="#d94f21" stroke-width="3"/>
      <text x="400" y="325" text-anchor="middle" fill="#14181d" font-family="Inter,sans-serif" font-size="24" font-weight="700">${label}</text>
      <text x="400" y="360" text-anchor="middle" fill="#5c6570" font-family="Inter,sans-serif" font-size="16">DIY toolmate Co-op</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  const CATEGORIES = [
    'All Equipment',
    'Drilling & Demolition',
    'Woodwork & Cutting',
    'Outdoor & Yard',
    'Cleaning & Wash',
    'Ladders & Access',
    'Hand & Socket Kits'
  ];

  const PROJECT_SHORTCUTS = [
    { label: 'Wall Breaking', query: 'Concrete' },
    { label: 'Patio Wash', query: 'Washer' },
    { label: 'Shelf Mounting', query: 'Drill' },
    { label: 'Garden Trim', query: 'Chainsaw' },
    { label: 'Painting Reach', query: 'Ladder' }
  ];

  const AREAS = [
    'All Areas',
    'Indiranagar',
    'Koramangala',
    'Domlur',
    'HSR Layout',
    'Jayanagar',
    'Whitefield'
  ];

  const PHOTO_PRESETS = [
    { label: 'Breaker', src: 'assets/demolition-hammer.jpg' },
    { label: 'Chainsaw', src: 'assets/chainsaw.jpg' },
    { label: 'Washer', src: 'assets/pressure-washer.jpg' },
    { label: 'Ladder', src: 'assets/ladder.jpg' }
  ];

  const INITIAL_TOOLS = [
    {
      id: 'tm-1',
      title: 'SDS-Max Concrete Breaker 1500W',
      category: 'Drilling & Demolition',
      image: 'assets/demolition-hammer.jpg',
      distanceKm: 1.1,
      area: 'Indiranagar',
      location: 'Indiranagar, Bengaluru',
      dailyRate: 640,
      deposit: 2800,
      rating: 4.9,
      reviewsCount: 33,
      lenderName: 'Brickline Tool Co.',
      lenderType: 'Partner Shop',
      available: true,
      description: 'Low-vibration wall and slab breaker with dual hardened chisels. Great for kitchen tile removal and masonry channeling.',
      specs: ['1500W Motor', '16.8 J Impact', 'Point & Flat Chisels', 'Hard Carry Case']
    },
    {
      id: 'tm-2',
      title: 'Cordless 12" Brushless Pruning Chainsaw',
      category: 'Outdoor & Yard',
      image: 'assets/chainsaw.jpg',
      distanceKm: 2.3,
      area: 'Koramangala',
      location: 'Koramangala, Bengaluru',
      dailyRate: 420,
      deposit: 1800,
      rating: 4.8,
      reviewsCount: 21,
      lenderName: 'Vikram K.',
      lenderType: 'Neighbor Lender',
      available: true,
      description: 'Quiet battery-powered 12-inch bar saw with quick-turn chain tensioning for weekend branch clearing and garden pruning.',
      specs: ['12" Low-Kick Bar', '20V 5Ah Battery', 'Tool-Free Tensioner', 'Bar Scabbard']
    },
    {
      id: 'tm-3',
      title: 'Compact 130-Bar Silent Jet Pressure Washer',
      category: 'Cleaning & Wash',
      image: 'assets/pressure-washer.jpg',
      distanceKm: 2.9,
      area: 'HSR Layout',
      location: 'HSR Layout, Bengaluru',
      dailyRate: 360,
      deposit: 1400,
      rating: 4.8,
      reviewsCount: 18,
      lenderName: 'Kavya S.',
      lenderType: 'Neighbor Lender',
      available: true,
      description: 'Quiet induction washer built for driveway moss, balcony tiles, bike washes, and stone compound walls.',
      specs: ['130 Bar Max', '6m Flexible Hose', '420 L/hr Flow', 'Rotary & Foam Lance']
    },
    {
      id: 'tm-4',
      title: 'Twin-Section 16ft Aluminum Extension Ladder',
      category: 'Ladders & Access',
      image: 'assets/ladder.jpg',
      distanceKm: 1.8,
      area: 'Jayanagar',
      location: 'Jayanagar, Bengaluru',
      dailyRate: 240,
      deposit: 1100,
      rating: 4.7,
      reviewsCount: 16,
      lenderName: 'Cornerstone Hardware',
      lenderType: 'Partner Shop',
      available: true,
      description: 'Double-rung locking extension ladder with wide rubber feet for safe exterior painting, gutter cleaning, and lighting installs.',
      specs: ['16 ft Reach', '150 kg Rated', '9.5 kg Frame', 'Safety Rung Locks']
    },
    {
      id: 'tm-5',
      title: '18V Brushless Combi Drill & Bit Case',
      category: 'Drilling & Demolition',
      image: 'https://images.unsplash.com/photo-1592054286113-649ba108e968?auto=format&fit=crop&q=80&w=900',
      distanceKm: 0.7,
      area: 'Indiranagar',
      location: 'Indiranagar, Bengaluru',
      dailyRate: 280,
      deposit: 1200,
      rating: 4.9,
      reviewsCount: 39,
      lenderName: 'Siddharth N.',
      lenderType: 'Neighbor Lender',
      available: true,
      description: 'Compact hammer-drill driver with two spare packs and masonry/wood bits for shelving, curtain rods, and flat-pack builds.',
      specs: ['18V Brushless', '50 Nm Torque', '2× Lithium Packs', '24-Bit Case']
    },
    {
      id: 'tm-6',
      title: 'Metric Chrome-Vanadium Ratchet & Socket Set',
      category: 'Hand & Socket Kits',
      image: 'https://images.unsplash.com/photo-1581085271555-d32ebe05933a?auto=format&fit=crop&q=80&w=900',
      distanceKm: 0.6,
      area: 'Domlur',
      location: 'Domlur, Bengaluru',
      dailyRate: 160,
      deposit: 700,
      rating: 4.9,
      reviewsCount: 27,
      lenderName: 'Raghav M.',
      lenderType: 'Neighbor Lender',
      available: true,
      description: 'Fine-tooth ratchet handle with deep sockets and extension bars ideal for bike repairs, car servicing, and bolt assembly.',
      specs: ['Chrome-Vanadium', '72-Tooth Ratchet', 'Metric 8–24mm', 'Compact Case']
    },
    {
      id: 'tm-7',
      title: 'Compact 4" Tile & Metal Angle Grinder',
      category: 'Woodwork & Cutting',
      image: 'https://images.unsplash.com/photo-1530939027401-cca9976c77f7?auto=format&fit=crop&q=80&w=900',
      distanceKm: 2.1,
      area: 'Whitefield',
      location: 'Whitefield, Bengaluru',
      dailyRate: 210,
      deposit: 900,
      rating: 4.8,
      reviewsCount: 24,
      lenderName: 'Indus Maker Hub',
      lenderType: 'Partner Shop',
      available: false,
      description: 'Slim-grip 840W grinder ready for metal pipe trimming, weld cleanup, rust brushing, and ceramic tile cuts.',
      specs: ['840W Motor', '100mm Guard', '11,000 RPM', '3 Fresh Discs']
    },
    {
      id: 'tm-8',
      title: 'Home Plumbing & Forged Yard Prep Bundle',
      category: 'Hand & Socket Kits',
      image: 'https://images.unsplash.com/photo-1505728068082-c4e7a2a3a46d?auto=format&fit=crop&q=80&w=900',
      distanceKm: 1.5,
      area: 'Koramangala',
      location: 'Koramangala, Bengaluru',
      dailyRate: 170,
      deposit: 800,
      rating: 4.7,
      reviewsCount: 12,
      lenderName: 'Divya P.',
      lenderType: 'Neighbor Lender',
      available: true,
      description: 'All-in-one manual grip kit pairing a heavy-jaw pipe wrench with a forged camp hatchet and utility layout blade.',
      specs: ['Drop-Forged Steel', 'Adjustable Jaws', 'Anti-Rust Finish', 'Canvas Tote']
    },
    {
      id: 'tm-9',
      title: 'Precision Calibration & Site Check Kit',
      category: 'Woodwork & Cutting',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=900',
      distanceKm: 0.9,
      area: 'Domlur',
      location: 'Domlur, Bengaluru',
      dailyRate: 220,
      deposit: 1000,
      rating: 5.0,
      reviewsCount: 29,
      lenderName: 'Apex Rent Studio',
      lenderType: 'Partner Shop',
      available: true,
      description: 'Clean bench & interior layout measurement kit suited for renovation estimates, leveling checks, and carpentry alignment.',
      specs: ['High-Precision Sensors', 'Digital Readout', 'Protective Case', 'Batteries Ready']
    }
  ];

  const INITIAL_LISTINGS = [
    {
      id: 'mine-1',
      toolRefId: 'tm-5',
      title: '18V Brushless Combi Drill & Bit Case',
      category: 'Drilling & Demolition',
      dailyRate: 280,
      deposit: 1200,
      status: 'Available',
      image: 'https://images.unsplash.com/photo-1592054286113-649ba108e968?auto=format&fit=crop&q=80&w=900',
      totalEarned: 1680,
      rentalsCount: 6
    }
  ];

  const INITIAL_REQUESTS = [
    {
      id: 'bk-401',
      listingId: 'mine-1',
      toolTitle: '18V Brushless Combi Drill & Bit Case',
      borrowerName: 'Ananya Rao',
      borrowerRating: 4.9,
      startDate: todayPlus(1),
      endDate: todayPlus(3),
      totalDays: 2,
      totalAmount: 560,
      depositAmount: 1200,
      status: 'Pending Verification'
    }
  ];

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.tools) && parsed.tools.length) {
          return {
            tools: parsed.tools,
            userListings: Array.isArray(parsed.userListings) ? parsed.userListings : INITIAL_LISTINGS,
            incomingRequests: Array.isArray(parsed.incomingRequests) ? parsed.incomingRequests : INITIAL_REQUESTS,
            myRentals: Array.isArray(parsed.myRentals) ? parsed.myRentals : [],
            savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : []
          };
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return {
      tools: structuredClone(INITIAL_TOOLS),
      userListings: structuredClone(INITIAL_LISTINGS),
      incomingRequests: structuredClone(INITIAL_REQUESTS),
      myRentals: [],
      savedIds: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          tools: state.tools,
          userListings: state.userListings,
          incomingRequests: state.incomingRequests,
          myRentals: state.myRentals,
          savedIds: state.savedIds
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }

  const persisted = loadState();
  const state = {
    activeTab: 'borrow',
    searchQuery: '',
    selectedCategory: 'All Equipment',
    selectedArea: 'All Areas',
    maxDailyRate: 800,
    availableOnly: false,
    savedOnly: false,
    sortBy: 'nearest',
    tools: persisted.tools,
    userListings: persisted.userListings,
    incomingRequests: persisted.incomingRequests,
    myRentals: persisted.myRentals,
    savedIds: persisted.savedIds,
    selectedToolForBooking: null,
    bookingStart: todayPlus(0),
    bookingEnd: todayPlus(2),
    photoVerified: true,
    fulfillment: 'pickup',
    selectedPresetPhoto: PHOTO_PRESETS[0].src,
    uploadedPhotoDataUrl: null
  };

  const els = {
    brandHomeBtn: document.getElementById('brandHomeBtn'),
    searchInput: document.getElementById('searchInput'),
    locationBtn: document.getElementById('locationBtn'),
    selectedAreaLabel: document.getElementById('selectedAreaLabel'),
    locationDropdown: document.getElementById('locationDropdown'),
    tabBorrow: document.getElementById('tabBorrow'),
    tabLender: document.getElementById('tabLender'),
    pendingBadge: document.getElementById('pendingBadge'),
    borrowView: document.getElementById('borrowView'),
    lenderView: document.getElementById('lenderView'),
    heroToolCount: document.getElementById('heroToolCount'),
    heroProjectPills: document.getElementById('heroProjectPills'),
    heroShowcase: document.getElementById('heroShowcase'),
    heroBrowseBtn: document.getElementById('heroBrowseBtn'),
    heroListBtn: document.getElementById('heroListBtn'),
    catalogSection: document.getElementById('catalogSection'),
    myRentalsStrip: document.getElementById('myRentalsStrip'),
    categoryPills: document.getElementById('categoryPills'),
    maxPriceRange: document.getElementById('maxPriceRange'),
    maxPriceValue: document.getElementById('maxPriceValue'),
    availableOnlyToggle: document.getElementById('availableOnlyToggle'),
    savedOnlyBtn: document.getElementById('savedOnlyBtn'),
    savedCount: document.getElementById('savedCount'),
    sidebarResetBtn: document.getElementById('sidebarResetBtn'),
    toolCountPill: document.getElementById('toolCountPill'),
    activeAreaNote: document.getElementById('activeAreaNote'),
    sortSelect: document.getElementById('sortSelect'),
    toolGrid: document.getElementById('toolGrid'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    openAddToolBtn: document.getElementById('openAddToolBtn'),
    metricTotalListed: document.getElementById('metricTotalListed'),
    metricAvailableSub: document.getElementById('metricAvailableSub'),
    metricTotalEarnings: document.getElementById('metricTotalEarnings'),
    metricCompletedRentals: document.getElementById('metricCompletedRentals'),
    metricPendingRequests: document.getElementById('metricPendingRequests'),
    requestsList: document.getElementById('requestsList'),
    inventoryCountPill: document.getElementById('inventoryCountPill'),
    inventoryGrid: document.getElementById('inventoryGrid'),
    bookingModal: document.getElementById('bookingModal'),
    bookingModalBody: document.getElementById('bookingModalBody'),
    addToolModal: document.getElementById('addToolModal'),
    addToolForm: document.getElementById('addToolForm'),
    photoPresets: document.getElementById('photoPresets'),
    newPhotoUpload: document.getElementById('newPhotoUpload'),
    uploadPreviewWrap: document.getElementById('uploadPreviewWrap'),
    uploadPreviewImg: document.getElementById('uploadPreviewImg'),
    uploadPreviewName: document.getElementById('uploadPreviewName'),
    detailModal: document.getElementById('detailModal'),
    detailModalBody: document.getElementById('detailModalBody'),
    toastContainer: document.getElementById('toastContainer')
  };

  function wireFallback(img) {
    if (!img) return;
    img.addEventListener('error', () => {
      if (!img.dataset.fallbackApplied) {
        img.dataset.fallbackApplied = '1';
        img.src = fallbackToolImage(img.dataset.fallbackTitle);
      }
    });
  }

  function injectStaticIcons() {
    document.getElementById('brandIcon').innerHTML = icon('wrench', { strokeWidth: 2.3 });
    document.getElementById('searchIcon').innerHTML = icon('search');
    document.getElementById('locationIcon').innerHTML = icon('mapPin');
    document.getElementById('borrowTabIcon').innerHTML = icon('shoppingBag');
    document.getElementById('lenderTabIcon').innerHTML = icon('user');
    document.getElementById('trustShieldIcon').innerHTML = icon('shieldCheck');
    document.getElementById('trustSparkleBadge').innerHTML = `${icon('sparkles')}<span>Verified Co-op &amp; Escrow Protected</span>`;
    document.getElementById('heroArrowIcon').innerHTML = icon('arrowRight');
    document.getElementById('heroPlusIcon').innerHTML = icon('plusCircle');
    document.getElementById('savedFilterIcon').innerHTML = icon('heart');
    document.getElementById('emptyIcon').innerHTML = icon('wrench');
    document.getElementById('addToolBtnIcon').innerHTML = icon('plusCircle');
    document.getElementById('requestsClockIcon').innerHTML = icon('clock');
    document.getElementById('footerIcon').innerHTML = icon('wrench');
    document.getElementById('footerShieldIcon').innerHTML = icon('shieldCheck');
    document.getElementById('bookingModalZapIcon').innerHTML = icon('zap');
    document.getElementById('addToolModalIcon').innerHTML = icon('plusCircle');
    document.getElementById('detailModalIcon').innerHTML = icon('info');
    document.getElementById('uploadCameraIcon').innerHTML = icon('camera');

    document.querySelectorAll('.icon-close').forEach((btn) => {
      btn.innerHTML = icon('x');
    });
  }

  function showToast(message, variant = 'pine') {
    const toast = document.createElement('div');
    toast.className = `toast ${variant === 'amber' ? 'amber' : ''}`;
    toast.innerHTML = `${icon(variant === 'amber' ? 'sparkles' : 'checkCircle')}<span>${escapeHtml(message)}</span>`;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function calcDays(startStr, endStr) {
    if (!startStr || !endStr) return 1;
    const diff = new Date(endStr) - new Date(startStr);
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  }

  function getFilteredTools() {
    const q = state.searchQuery.trim().toLowerCase();
    const list = state.tools.filter((tool) => {
      const matchesSearch =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        tool.description.toLowerCase().includes(q) ||
        tool.location.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        (tool.specs || []).some((s) => s.toLowerCase().includes(q));
      const matchesCategory =
        state.selectedCategory === 'All Equipment' || tool.category === state.selectedCategory;
      const matchesArea =
        state.selectedArea === 'All Areas' ||
        tool.area === state.selectedArea ||
        tool.location.toLowerCase().includes(state.selectedArea.toLowerCase());
      const matchesPrice = Number(tool.dailyRate) <= state.maxDailyRate;
      const matchesAvailability = !state.availableOnly || tool.available;
      const matchesSaved = !state.savedOnly || state.savedIds.includes(tool.id);
      return matchesSearch && matchesCategory && matchesArea && matchesPrice && matchesAvailability && matchesSaved;
    });

    if (state.sortBy === 'price-asc') {
      list.sort((a, b) => a.dailyRate - b.dailyRate);
    } else if (state.sortBy === 'price-desc') {
      list.sort((a, b) => b.dailyRate - a.dailyRate);
    } else if (state.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    } else {
      list.sort((a, b) => Number(a.distanceKm || 99) - Number(b.distanceKm || 99));
    }
    return list;
  }

  function renderHero() {
    els.heroToolCount.textContent = String(state.tools.length);
    els.heroProjectPills.innerHTML = PROJECT_SHORTCUTS.map(
      (p) => `<button type="button" class="project-chip" data-project-query="${escapeHtml(p.query)}">${escapeHtml(p.label)}</button>`
    ).join('');

    const featured = state.tools.find((t) => t.id === 'tm-1') || state.tools[0];
    if (!featured) return;
    els.heroShowcase.innerHTML = `
      <article class="hero-feature-card" data-detail-id="${escapeHtml(featured.id)}">
        <div class="hero-feature-media">
          <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.title)}" data-fallback-title="${escapeHtml(featured.title)}" />
          <span class="hero-feature-pill">Weekend Pick • ${escapeHtml(featured.area)}</span>
        </div>
        <div class="hero-feature-body">
          <div>
            <span class="hero-feature-cat">${escapeHtml(featured.category)}</span>
            <h3>${escapeHtml(featured.title)}</h3>
          </div>
          <div class="hero-feature-price">
            <strong>₹${formatINR(featured.dailyRate)}</strong>
            <span>per day</span>
          </div>
        </div>
      </article>
    `;
    wireFallback(els.heroShowcase.querySelector('img[data-fallback-title]'));
  }

  function renderLocationDropdown() {
    els.selectedAreaLabel.textContent = state.selectedArea === 'All Areas' ? 'Bengaluru' : state.selectedArea;
    els.activeAreaNote.textContent =
      state.selectedArea === 'All Areas' ? 'across Bengaluru' : `in ${state.selectedArea}`;
    els.locationDropdown.innerHTML = AREAS.map((area) => {
      const active = state.selectedArea === area;
      return `<button type="button" class="location-option ${active ? 'active' : ''}" data-area="${escapeHtml(area)}">
        <span>${escapeHtml(area)}</span>
        ${active ? icon('check') : ''}
      </button>`;
    }).join('');
  }

  function renderCategories() {
    els.categoryPills.innerHTML = CATEGORIES.map((cat) => {
      const active = state.selectedCategory === cat;
      const count =
        cat === 'All Equipment'
          ? state.tools.length
          : state.tools.filter((t) => t.category === cat).length;
      return `<button type="button" class="category-pill ${active ? 'active' : ''}" data-cat="${escapeHtml(cat)}">
        <span>${escapeHtml(cat)}</span>
        <span class="cat-count">${count}</span>
      </button>`;
    }).join('');
  }

  function renderMyRentals() {
    if (!state.myRentals.length) {
      els.myRentalsStrip.classList.add('hidden');
      els.myRentalsStrip.innerHTML = '';
      return;
    }
    els.myRentalsStrip.classList.remove('hidden');
    els.myRentalsStrip.innerHTML = `
      <div class="rentals-strip-head">
        <h3 class="rentals-strip-title">${icon('shieldCheck')}<span>Active Escrow Bookings (${state.myRentals.length})</span></h3>
      </div>
      <div class="rentals-strip-list">
        ${state.myRentals
          .map(
            (r) => `
          <div class="rental-active-card">
            <img src="${escapeHtml(r.image)}" alt="${escapeHtml(r.toolTitle)}" />
            <div class="rental-active-info">
              <h4>${escapeHtml(r.toolTitle)}</h4>
              <p>${escapeHtml(r.startDate)} → ${escapeHtml(r.endDate)} • Deposit ₹${formatINR(r.deposit)} held</p>
              <span class="otp-pill">Pickup OTP: ${escapeHtml(r.otp)}</span>
            </div>
            <button type="button" class="btn btn-outline" data-return-rental="${escapeHtml(r.id)}">Return</button>
          </div>`
          )
          .join('')}
      </div>
    `;
  }

  function renderToolGrid() {
    const filtered = getFilteredTools();
    els.toolCountPill.textContent = `${filtered.length} ${filtered.length === 1 ? 'tool' : 'tools'}`;
    els.savedCount.textContent = String(state.savedIds.length);
    els.savedOnlyBtn.classList.toggle('active', state.savedOnly);
    els.maxPriceValue.textContent = `₹${state.maxDailyRate}/day`;

    if (filtered.length === 0) {
      els.toolGrid.innerHTML = '';
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.toolGrid.innerHTML = filtered
      .map((tool) => {
        const isSaved = state.savedIds.includes(tool.id);
        const isPartner = tool.lenderType === 'Partner Shop';
        const distLabel = `${Number(tool.distanceKm || 0.4).toFixed(1)} km`;
        const specsPreview = (tool.specs || []).slice(0, 2);

        return `
        <article class="tool-card">
          <div class="tool-media" data-detail-id="${escapeHtml(tool.id)}">
            <img src="${escapeHtml(tool.image)}" alt="${escapeHtml(tool.title)}" loading="lazy" data-fallback-title="${escapeHtml(tool.title)}" />
            <div class="media-top-left">
              <span class="lender-badge ${isPartner ? 'verified' : 'peer'}">
                ${icon('shieldCheck')}
                <span>${escapeHtml(tool.lenderType)}</span>
              </span>
            </div>
            <div class="media-top-right">
              <span class="distance-pill">
                ${icon('mapPin')}
                <span>${distLabel}</span>
              </span>
              <button
                type="button"
                class="save-btn ${isSaved ? 'saved' : ''}"
                data-save-id="${escapeHtml(tool.id)}"
                title="${isSaved ? 'Remove from saved' : 'Save tool'}"
                aria-label="${isSaved ? 'Remove from saved' : 'Save tool'}"
              >
                ${icon('heart', { fill: isSaved ? 'currentColor' : 'none' })}
              </button>
            </div>
            ${!tool.available ? '<span class="rented-overlay-pill">Out on rental</span>' : ''}
          </div>

          <div class="tool-body">
            <div class="tool-meta-row">
              <span>${escapeHtml(tool.category)}</span>
              <span class="rating-wrap">
                ${icon('star', { fill: 'currentColor' })}
                <span>${Number(tool.rating).toFixed(1)}</span>
                <span class="reviews">(${tool.reviewsCount})</span>
              </span>
            </div>

            <h3 class="tool-title" data-detail-id="${escapeHtml(tool.id)}">${escapeHtml(tool.title)}</h3>
            <p class="tool-desc">${escapeHtml(tool.description)}</p>

            ${
              specsPreview.length
                ? `<div class="spec-tags">${specsPreview.map((s) => `<span class="spec-tag">${escapeHtml(s.trim())}</span>`).join('')}</div>`
                : ''
            }

            <div class="tool-footer">
              <div>
                <div class="price-row">
                  <span class="price-amount">₹${formatINR(tool.dailyRate)}</span>
                  <span class="price-unit">/ day</span>
                </div>
                <div class="deposit-line">
                  Hold: <strong>₹${formatINR(tool.deposit)}</strong>
                </div>
              </div>

              <button
                type="button"
                class="btn ${tool.available ? 'btn-primary' : 'btn-rented'}"
                data-book-id="${escapeHtml(tool.id)}"
                ${tool.available ? '' : 'disabled'}
              >
                <span>${tool.available ? 'Book' : 'Booked'}</span>
                ${tool.available ? icon('arrowRight') : ''}
              </button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    els.toolGrid.querySelectorAll('img[data-fallback-title]').forEach(wireFallback);
  }

  function renderLenderHub() {
    const pendingCount = state.incomingRequests.filter((r) => r.status === 'Pending Verification').length;
    const totalEarned = state.userListings.reduce((sum, item) => sum + Number(item.totalEarned || 0), 0);
    const totalRentals = state.userListings.reduce((sum, item) => sum + Number(item.rentalsCount || 0), 0);
    const availableCount = state.userListings.filter((item) => item.status === 'Available').length;

    els.metricTotalListed.textContent = String(state.userListings.length);
    els.metricAvailableSub.textContent = `${availableCount} currently available`;
    els.metricTotalEarnings.textContent = `₹${formatINR(totalEarned)}`;
    els.metricCompletedRentals.textContent = `${totalRentals} completed rentals`;
    els.metricPendingRequests.textContent = String(pendingCount);
    els.inventoryCountPill.textContent = `${state.userListings.length} ${state.userListings.length === 1 ? 'item' : 'items'}`;

    els.pendingBadge.textContent = String(pendingCount);
    els.pendingBadge.classList.toggle('hidden', pendingCount === 0);

    if (state.incomingRequests.length === 0) {
      els.requestsList.innerHTML = `<p style="font-size:13px;color:var(--muted);margin:0;">No pending requests right now.</p>`;
    } else {
      els.requestsList.innerHTML = state.incomingRequests
        .map((req) => {
          const isPending = req.status === 'Pending Verification';
          const badgeClass = req.status === 'Accepted' ? 'accepted' : 'rejected';
          return `
          <div class="request-card">
            <div class="request-info">
              <div class="request-head">
                <span class="request-tool">${escapeHtml(req.toolTitle)}</span>
                <span class="duration-pill">${req.totalDays} ${req.totalDays === 1 ? 'Day' : 'Days'}</span>
              </div>
              <div class="request-meta">
                <span>Borrower: <strong>${escapeHtml(req.borrowerName)}</strong> (★ ${req.borrowerRating})</span>
                <span>•</span>
                <span>${escapeHtml(req.startDate)} → ${escapeHtml(req.endDate)}</span>
              </div>
              <div class="request-payout">
                Payout ₹${formatINR(req.totalAmount)} &nbsp;•&nbsp; Deposit Hold ₹${formatINR(req.depositAmount)}
              </div>
            </div>
            <div class="request-actions">
              ${
                isPending
                  ? `
                <button type="button" class="btn btn-pine" data-req-id="${escapeHtml(req.id)}" data-req-action="Accepted">
                  ${icon('check')}<span>Approve</span>
                </button>
                <button type="button" class="btn btn-danger-outline" data-req-id="${escapeHtml(req.id)}" data-req-action="Rejected">
                  ${icon('x')}<span>Decline</span>
                </button>`
                  : `<span class="status-pill ${badgeClass}">${escapeHtml(req.status)}</span>`
              }
            </div>
          </div>`;
        })
        .join('');
    }

    els.inventoryGrid.innerHTML = state.userListings
      .map((item) => {
        const isAvail = item.status === 'Available';
        return `
        <div class="inventory-card">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" data-fallback-title="${escapeHtml(item.title)}" />
          <div class="inventory-info">
            <h4>${escapeHtml(item.title)}</h4>
            <p class="inventory-rate">₹${formatINR(item.dailyRate)}/day • Hold ₹${formatINR(item.deposit)}</p>
            <div class="inventory-bottom">
              <span class="inventory-earned">Earned ₹${formatINR(item.totalEarned)}</span>
              <button
                type="button"
                class="availability-toggle ${isAvail ? 'is-available' : 'is-paused'}"
                data-toggle-listing="${escapeHtml(item.id)}"
                title="Toggle listing availability"
              >
                ${escapeHtml(item.status)}
              </button>
            </div>
          </div>
        </div>`;
      })
      .join('');

    els.inventoryGrid.querySelectorAll('img[data-fallback-title]').forEach(wireFallback);
  }

  function renderTabs() {
    const isBorrow = state.activeTab === 'borrow';
    els.tabBorrow.classList.toggle('active', isBorrow);
    els.tabBorrow.setAttribute('aria-selected', String(isBorrow));
    els.tabLender.classList.toggle('active', !isBorrow);
    els.tabLender.setAttribute('aria-selected', String(!isBorrow));
    els.borrowView.classList.toggle('hidden', !isBorrow);
    els.lenderView.classList.toggle('hidden', isBorrow);
  }

  function renderPhotoPresets() {
    els.photoPresets.innerHTML = PHOTO_PRESETS.map((preset) => {
      const selected = !state.uploadedPhotoDataUrl && state.selectedPresetPhoto === preset.src;
      return `<button type="button" class="preset-thumb ${selected ? 'selected' : ''}" data-preset-src="${escapeHtml(preset.src)}" title="${escapeHtml(preset.label)}">
        <img src="${escapeHtml(preset.src)}" alt="${escapeHtml(preset.label)}" />
      </button>`;
    }).join('');
  }

  function openModal(modalId) {
    document.getElementById(modalId).classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
    const anyOpen = document.querySelectorAll('.modal-backdrop:not(.hidden)').length > 0;
    if (!anyOpen) document.body.style.overflow = '';
  }

  function openToolDetail(toolId) {
    const tool = state.tools.find((t) => t.id === toolId);
    if (!tool) return;
    const isPartner = tool.lenderType === 'Partner Shop';
    const initial = (tool.lenderName || 'T').charAt(0).toUpperCase();

    els.detailModalBody.innerHTML = `
      <div class="modal-body">
        <div class="detail-hero">
          <img src="${escapeHtml(tool.image)}" alt="${escapeHtml(tool.title)}" data-fallback-title="${escapeHtml(tool.title)}" />
          <div class="media-top-left">
            <span class="lender-badge ${isPartner ? 'verified' : 'peer'}">
              ${icon('shieldCheck')}<span>${escapeHtml(tool.lenderType)}</span>
            </span>
          </div>
          <div class="media-top-right">
            <span class="distance-pill">${icon('mapPin')}<span>${escapeHtml(tool.location)}</span></span>
          </div>
        </div>

        <div class="tool-meta-row">
          <span>${escapeHtml(tool.category)}</span>
          <span class="rating-wrap">
            ${icon('star', { fill: 'currentColor' })}
            <span>${Number(tool.rating).toFixed(1)}</span>
            <span class="reviews">(${tool.reviewsCount} reviews)</span>
          </span>
        </div>

        <h2 style="margin:6px 0 0;font-size:21px;color:var(--ink);">${escapeHtml(tool.title)}</h2>
        <p style="margin:8px 0 0;font-size:13px;color:var(--muted);line-height:1.58;">${escapeHtml(tool.description)}</p>

        <h4 style="margin:18px 0 0;font-size:11px;text-transform:uppercase;letter-spacing:0.07em;color:var(--subtle);">Included &amp; Highlights</h4>
        <div class="detail-specs-grid">
          ${(tool.specs || ['Inspected & Ready'])
            .map((s) => `<div class="detail-spec-item">${icon('checkCircle')}<span>${escapeHtml(s.trim())}</span></div>`)
            .join('')}
        </div>

        <div class="lender-card-mini">
          <div class="lender-mini-left">
            <div class="lender-avatar">${escapeHtml(initial)}</div>
            <div>
              <h5>${escapeHtml(tool.lenderName)}</h5>
              <p>${escapeHtml(tool.lenderType)} • Escrow &amp; Photo-Check Ready</p>
            </div>
          </div>
          <div style="text-align:right;">
            <div class="price-amount" style="font-size:20px;">₹${formatINR(tool.dailyRate)}<span class="price-unit">/day</span></div>
            <div class="deposit-line">Hold ₹${formatINR(tool.deposit)}</div>
          </div>
        </div>

        <div class="modal-actions" style="margin-top:18px;">
          <button type="button" class="btn btn-ghost" data-close-modal="detailModal">Close</button>
          <button
            type="button"
            class="btn ${tool.available ? 'btn-primary' : 'btn-rented'}"
            id="detailBookNowBtn"
            ${tool.available ? '' : 'disabled'}
          >
            <span>${tool.available ? 'Reserve This Tool' : 'Currently Booked'}</span>
            ${tool.available ? icon('arrowRight') : ''}
          </button>
        </div>
      </div>
    `;

    wireFallback(els.detailModalBody.querySelector('img[data-fallback-title]'));

    const bookBtn = document.getElementById('detailBookNowBtn');
    if (bookBtn && tool.available) {
      bookBtn.addEventListener('click', () => {
        closeModal('detailModal');
        openBookingModal(tool.id);
      });
    }

    openModal('detailModal');
  }

  function renderBookingForm() {
    const tool = state.selectedToolForBooking;
    if (!tool) return;
    const days = calcDays(state.bookingStart, state.bookingEnd);
    const rentalSubtotal = tool.dailyRate * days;
    const discount = days >= MULTIDAY_DISCOUNT_DAYS ? Math.round(rentalSubtotal * MULTIDAY_DISCOUNT_RATE) : 0;
    const deliveryCharge = state.fulfillment === 'delivery' ? DELIVERY_FEE : 0;
    const totalAuth = rentalSubtotal - discount + PROTECTION_FEE + deliveryCharge + tool.deposit;

    els.bookingModalBody.innerHTML = `
      <form id="bookingForm" class="modal-body form-stack">
        <div class="booking-brief">
          <img src="${escapeHtml(tool.image)}" alt="${escapeHtml(tool.title)}" data-fallback-title="${escapeHtml(tool.title)}" />
          <div>
            <h4>${escapeHtml(tool.title)}</h4>
            <p>${escapeHtml(tool.lenderName)} • ${escapeHtml(tool.location)}</p>
            <div class="rate">₹${formatINR(tool.dailyRate)} / day ${days < MULTIDAY_DISCOUNT_DAYS ? '<span style="color:var(--pine);font-weight:600;font-size:11px;">• Save 10% on 3+ days</span>' : ''}</div>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label for="bookingStartInput">Pickup Date</label>
            <input type="date" id="bookingStartInput" class="form-input" value="${escapeHtml(state.bookingStart)}" required />
          </div>
          <div class="form-group">
            <label for="bookingEndInput">Return Date</label>
            <input type="date" id="bookingEndInput" class="form-input" value="${escapeHtml(state.bookingEnd)}" min="${escapeHtml(state.bookingStart)}" required />
          </div>
        </div>

        <div class="form-group">
          <label>Handover Method</label>
          <div class="fulfillment-toggle">
            <button type="button" class="fulfillment-option ${state.fulfillment === 'pickup' ? 'active' : ''}" data-fulfillment="pickup">
              Neighborhood Pickup
              <small>Free • Meet lender locally</small>
            </button>
            <button type="button" class="fulfillment-option ${state.fulfillment === 'delivery' ? 'active' : ''}" data-fulfillment="delivery">
              Doorstep Drop-off
              <small>+₹${DELIVERY_FEE} • Same-day courier</small>
            </button>
          </div>
        </div>

        <div class="handover-box">
          <div class="handover-row">
            <label class="handover-label" for="photoVerifyCheck">
              ${icon('camera')}
              <span>Two-Photo Condition Check</span>
            </label>
            <input type="checkbox" id="photoVerifyCheck" ${state.photoVerified ? 'checked' : ''} />
          </div>
          <p>Snap 2 quick pickup photos to lock in baseline condition and ensure a smooth deposit release.</p>
        </div>

        <div class="price-breakdown">
          <div class="price-line">
            <span>Rental (${days} ${days === 1 ? 'day' : 'days'})</span>
            <strong>₹${formatINR(rentalSubtotal)}</strong>
          </div>
          ${
            discount > 0
              ? `<div class="price-line discount"><span>3+ Day Project Discount (10%)</span><strong>−₹${formatINR(discount)}</strong></div>`
              : ''
          }
          <div class="price-line">
            <span>Co-op Protection Fee</span>
            <strong>₹${PROTECTION_FEE}</strong>
          </div>
          ${
            deliveryCharge
              ? `<div class="price-line"><span>Same-Day Doorstep Drop-off</span><strong>₹${DELIVERY_FEE}</strong></div>`
              : ''
          }
          <div class="price-line deposit">
            <span>${icon('shieldCheck')} Refundable Deposit Hold</span>
            <span>₹${formatINR(tool.deposit)}</span>
          </div>
          <div class="price-line total">
            <span>Total Authorization</span>
            <span>₹${formatINR(totalAuth)}</span>
          </div>
        </div>

        <button type="submit" id="confirmBookingBtn" class="btn btn-primary btn-lg" style="width:100%;">
          <span>Confirm &amp; Hold Deposit</span>
          ${icon('chevronRight')}
        </button>
      </form>
    `;

    wireFallback(els.bookingModalBody.querySelector('img[data-fallback-title]'));

    document.getElementById('bookingStartInput').addEventListener('change', (e) => {
      state.bookingStart = e.target.value;
      if (state.bookingEnd < state.bookingStart) state.bookingEnd = state.bookingStart;
      renderBookingForm();
    });

    document.getElementById('bookingEndInput').addEventListener('change', (e) => {
      state.bookingEnd = e.target.value;
      renderBookingForm();
    });

    document.getElementById('photoVerifyCheck').addEventListener('change', (e) => {
      state.photoVerified = e.target.checked;
    });

    els.bookingModalBody.querySelectorAll('[data-fulfillment]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fulfillment = btn.dataset.fulfillment;
        renderBookingForm();
      });
    });

    document.getElementById('bookingForm').addEventListener('submit', handleBookingSubmit);
  }

  function openBookingModal(toolId) {
    const tool = state.tools.find((t) => t.id === toolId);
    if (!tool || !tool.available) return;
    state.selectedToolForBooking = tool;
    state.bookingStart = todayPlus(0);
    state.bookingEnd = todayPlus(2);
    state.fulfillment = 'pickup';
    state.photoVerified = true;
    renderBookingForm();
    openModal('bookingModal');
  }

  function handleBookingSubmit(e) {
    e.preventDefault();
    const tool = state.selectedToolForBooking;
    if (!tool) return;
    const btn = document.getElementById('confirmBookingBtn');
    btn.disabled = true;
    btn.innerHTML = '<span>Locking Deposit Hold...</span>';

    setTimeout(() => {
      const otp = String(Math.floor(1000 + Math.random() * 9000));
      const days = calcDays(state.bookingStart, state.bookingEnd);

      state.tools = state.tools.map((t) => (t.id === tool.id ? { ...t, available: false } : t));
      state.myRentals.unshift({
        id: `rent-${Date.now()}`,
        toolId: tool.id,
        toolTitle: tool.title,
        image: tool.image,
        startDate: state.bookingStart,
        endDate: state.bookingEnd,
        days,
        deposit: tool.deposit,
        otp
      });

      saveState();
      renderAll();

      els.bookingModalBody.innerHTML = `
        <div class="modal-body booking-success">
          <div class="success-ring">${icon('checkCircle')}</div>
          <h4>You're booked!</h4>
          <div class="success-card">
            A refundable deposit of <strong>₹${formatINR(tool.deposit)}</strong> is safely placed on hold for
            <strong>${escapeHtml(tool.title)}</strong> (${days} ${days === 1 ? 'day' : 'days'}).
            <br />Give this OTP to <strong>${escapeHtml(tool.lenderName)}</strong> at handover${
              state.photoVerified ? ' after your two-photo check.' : '.'
            }
            <div>
              <span class="otp-display">OTP ${otp}</span>
            </div>
          </div>
          <button type="button" class="btn btn-dark" id="doneBookingBtn">Back to catalog</button>
        </div>
      `;

      document.getElementById('doneBookingBtn').addEventListener('click', () => {
        closeModal('bookingModal');
        state.selectedToolForBooking = null;
      });
      showToast(`Reserved ${tool.title} • OTP ${otp}`);
    }, 850);
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedCategory = 'All Equipment';
    state.selectedArea = 'All Areas';
    state.maxDailyRate = 800;
    state.availableOnly = false;
    state.savedOnly = false;
    state.sortBy = 'nearest';
    els.searchInput.value = '';
    els.maxPriceRange.value = '800';
    els.availableOnlyToggle.checked = false;
    els.sortSelect.value = 'nearest';
    renderAll();
  }

  function renderAll() {
    renderTabs();
    renderHero();
    renderLocationDropdown();
    renderCategories();
    renderMyRentals();
    renderToolGrid();
    renderLenderHub();
  }

  function bindEvents() {
    els.brandHomeBtn.addEventListener('click', () => {
      state.activeTab = 'borrow';
      renderTabs();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    els.tabBorrow.addEventListener('click', () => {
      state.activeTab = 'borrow';
      renderTabs();
    });

    els.tabLender.addEventListener('click', () => {
      state.activeTab = 'lender';
      renderTabs();
      renderLenderHub();
    });

    els.heroBrowseBtn.addEventListener('click', () => {
      els.catalogSection.scrollIntoView({ behavior: 'smooth' });
    });

    els.heroListBtn.addEventListener('click', () => {
      state.uploadedPhotoDataUrl = null;
      state.selectedPresetPhoto = PHOTO_PRESETS[0].src;
      els.uploadPreviewWrap.classList.add('hidden');
      renderPhotoPresets();
      openModal('addToolModal');
    });

    els.heroProjectPills.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-project-query]');
      if (!chip) return;
      state.searchQuery = chip.dataset.projectQuery;
      els.searchInput.value = state.searchQuery;
      renderToolGrid();
      els.catalogSection.scrollIntoView({ behavior: 'smooth' });
    });

    els.heroShowcase.addEventListener('click', (e) => {
      const card = e.target.closest('[data-detail-id]');
      if (card) openToolDetail(card.dataset.detailId);
    });

    els.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderToolGrid();
    });

    els.locationBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      els.locationDropdown.classList.toggle('hidden');
    });

    els.locationDropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('[data-area]');
      if (!opt) return;
      state.selectedArea = opt.dataset.area;
      els.locationDropdown.classList.add('hidden');
      renderLocationDropdown();
      renderToolGrid();
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-wrap')) {
        els.locationDropdown.classList.add('hidden');
      }
    });

    els.categoryPills.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-cat]');
      if (!pill) return;
      state.selectedCategory = pill.dataset.cat;
      renderCategories();
      renderToolGrid();
    });

    els.maxPriceRange.addEventListener('input', (e) => {
      state.maxDailyRate = Number(e.target.value);
      renderToolGrid();
    });

    els.availableOnlyToggle.addEventListener('change', (e) => {
      state.availableOnly = e.target.checked;
      renderToolGrid();
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderToolGrid();
    });

    els.savedOnlyBtn.addEventListener('click', () => {
      state.savedOnly = !state.savedOnly;
      renderToolGrid();
    });

    els.sidebarResetBtn.addEventListener('click', resetAllFilters);
    els.resetFiltersBtn.addEventListener('click', resetAllFilters);

    els.toolGrid.addEventListener('click', (e) => {
      const saveBtn = e.target.closest('[data-save-id]');
      if (saveBtn) {
        e.stopPropagation();
        const id = saveBtn.dataset.saveId;
        if (state.savedIds.includes(id)) {
          state.savedIds = state.savedIds.filter((s) => s !== id);
          showToast('Removed from saved list', 'amber');
        } else {
          state.savedIds.push(id);
          showToast('Added to saved tools');
        }
        saveState();
        renderToolGrid();
        return;
      }

      const bookBtn = e.target.closest('[data-book-id]');
      if (bookBtn) {
        openBookingModal(bookBtn.dataset.bookId);
        return;
      }

      const detailTrigger = e.target.closest('[data-detail-id]');
      if (detailTrigger) {
        openToolDetail(detailTrigger.dataset.detailId);
      }
    });

    els.myRentalsStrip.addEventListener('click', (e) => {
      const retBtn = e.target.closest('[data-return-rental]');
      if (!retBtn) return;
      const rentId = retBtn.dataset.returnRental;
      const rental = state.myRentals.find((r) => r.id === rentId);
      if (!rental) return;
      state.myRentals = state.myRentals.filter((r) => r.id !== rentId);
      state.tools = state.tools.map((t) => (t.id === rental.toolId ? { ...t, available: true } : t));
      saveState();
      renderAll();
      showToast(`Returned! Deposit hold of ₹${formatINR(rental.deposit)} released.`);
    });

    els.openAddToolBtn.addEventListener('click', () => {
      state.uploadedPhotoDataUrl = null;
      state.selectedPresetPhoto = PHOTO_PRESETS[0].src;
      els.uploadPreviewWrap.classList.add('hidden');
      renderPhotoPresets();
      openModal('addToolModal');
    });

    els.photoPresets.addEventListener('click', (e) => {
      const thumb = e.target.closest('[data-preset-src]');
      if (!thumb) return;
      state.selectedPresetPhoto = thumb.dataset.presetSrc;
      state.uploadedPhotoDataUrl = null;
      els.uploadPreviewWrap.classList.add('hidden');
      renderPhotoPresets();
    });

    els.newPhotoUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.uploadedPhotoDataUrl = reader.result;
        els.uploadPreviewImg.src = reader.result;
        els.uploadPreviewName.textContent = file.name;
        els.uploadPreviewWrap.classList.remove('hidden');
        renderPhotoPresets();
      };
      reader.readAsDataURL(file);
    });

    els.addToolForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('newTitle').value.trim();
      const category = document.getElementById('newCategory').value;
      const location = document.getElementById('newLocation').value;
      const dailyRate = Number(document.getElementById('newDailyRate').value);
      const deposit = Number(document.getElementById('newDeposit').value);
      const description = document.getElementById('newDescription').value.trim();
      const specsRaw = document.getElementById('newSpecs').value.trim();

      if (!title || !dailyRate || !deposit) return;

      const area = location.split(',')[0].trim();
      const image = state.uploadedPhotoDataUrl || state.selectedPresetPhoto || PHOTO_PRESETS[0].src;
      const id = `user-${Date.now()}`;

      const createdTool = {
        id,
        title,
        category,
        image,
        distanceKm: 0.2,
        area,
        location,
        dailyRate,
        deposit,
        rating: 5.0,
        reviewsCount: 1,
        lenderName: 'You (Neighbor Lender)',
        lenderType: 'Neighbor Lender',
        available: true,
        description: description || 'Clean, inspected tool kept ready for weekend neighborhood rentals.',
        specs: specsRaw ? specsRaw.split(',').map((s) => s.trim()).filter(Boolean) : ['Inspected & Ready', 'Deposit Protected']
      };

      state.tools.unshift(createdTool);
      state.userListings.unshift({
        id: `mine-${Date.now()}`,
        toolRefId: id,
        title,
        category,
        dailyRate,
        deposit,
        status: 'Available',
        image,
        totalEarned: 0,
        rentalsCount: 0
      });

      els.addToolForm.reset();
      state.uploadedPhotoDataUrl = null;
      els.uploadPreviewWrap.classList.add('hidden');
      saveState();
      closeModal('addToolModal');
      renderAll();
      showToast(`"${title}" published to the co-op!`);
    });

    els.requestsList.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-req-action]');
      if (!btn) return;
      const reqId = btn.dataset.reqId;
      const newStatus = btn.dataset.reqAction;
      const req = state.incomingRequests.find((r) => r.id === reqId);
      if (!req) return;
      req.status = newStatus;

      if (newStatus === 'Accepted' && req.listingId) {
        const listing = state.userListings.find((l) => l.id === req.listingId);
        if (listing) {
          listing.totalEarned = Number(listing.totalEarned || 0) + Number(req.totalAmount || 0);
          listing.rentalsCount = Number(listing.rentalsCount || 0) + 1;
        }
        showToast(`Approved! ₹${formatINR(req.totalAmount)} added to earnings.`);
      } else {
        showToast('Booking request declined.', 'amber');
      }

      saveState();
      renderLenderHub();
    });

    els.inventoryGrid.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-toggle-listing]');
      if (!toggle) return;
      const listing = state.userListings.find((l) => l.id === toggle.dataset.toggleListing);
      if (!listing) return;
      listing.status = listing.status === 'Available' ? 'Paused' : 'Available';
      if (listing.toolRefId) {
        state.tools = state.tools.map((t) =>
          t.id === listing.toolRefId ? { ...t, available: listing.status === 'Available' } : t
        );
      }
      saveState();
      renderAll();
      showToast(`${listing.title} marked as ${listing.status}.`, 'amber');
    });

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains('modal-backdrop')) {
        closeModal(e.target.id);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop:not(.hidden)').forEach((m) => closeModal(m.id));
        els.locationDropdown.classList.add('hidden');
      }
    });
  }

  injectStaticIcons();
  bindEvents();
  renderAll();
})();
