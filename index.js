// ==========================================================================
// SafeGuard Pro - Premium JavaScript Application
// ==========================================================================

// 1. Premium Product Database
const PRODUCTS = [
    {
        id: "p1",
        name: "스마트 탄소섬유 안전모 (SafeHelmet X)",
        category: "ppe",
        price: 185000,
        image: "assets/smart_helmet.png",
        rating: 4.9,
        reviews: 124,
        cert: "KCs / CE 인증",
        badge: "HOT",
        desc: "초경량 탄소 섬유 소재와 골전도 스피커, LED 경광 센서가 탑재된 최첨단 프리미엄 스마트 안전모입니다. 현장 충격을 자동 감지하여 SOS 메시지를 전송합니다.",
        specs: {
            "재질": "Carbon Fiber (탄소 섬유)",
            "중량": "380g",
            "배터리": "USB-C 충전식 (최대 12시간 연속 사용)",
            "주요기능": "충격 감지 SOS 송신, LED 비상유도등, 블루투스 무전 송수신"
        }
    },
    {
        id: "p2",
        name: "다이얼 고기능성 안전화 (SafeBoots Elite)",
        category: "ppe",
        price: 129000,
        image: "assets/safety_boots.png",
        rating: 4.8,
        reviews: 98,
        cert: "KCs 1종 보통 작업용",
        badge: "NEW",
        desc: "고강도 다이얼 와이어 조임 시스템과 방수/투습 외피, 케블라(Kevlar) 방탄 방침판을 장착한 6인치 최고급 프로 안전화입니다.",
        specs: {
            "재질": "천연 소가죽 + Kevlar 방탄 내답판",
            "사이즈": "240mm ~ 290mm (5mm 단위)",
            "중량": "520g (260mm 기준)",
            "주요기능": "원터치 다이얼 핏, 방수/투습 방풍막, 정전기 방지 회로"
        }
    },
    {
        id: "p3",
        name: "고글 일체형 산업용 방진 마스크",
        category: "ppe",
        price: 58000,
        image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=300&auto=format&fit=crop",
        rating: 4.7,
        reviews: 45,
        cert: "식약처 KF94 / 공단 2급",
        badge: "BEST",
        desc: "김서림 방지 특수 코팅 고글과 고성능 정전 필터 마스크가 일체형으로 디자인되어 유해 가스 및 분진으로부터 시야와 호흡기를 완벽히 보호합니다.",
        specs: {
            "필터 규격": "특급/1급 교체식 정전 필터",
            "렌즈 스펙": "폴리카보네이트 (안티스크래치 및 김서림 방지)",
            "안면부 재질": "의료용 친환경 실리콘",
            "중량": "195g"
        }
    },
    {
        id: "p4",
        name: "광전식 스마트 화재 감지기 (IoT)",
        category: "fire",
        price: 75000,
        image: "https://images.unsplash.com/photo-1606206582933-b1ec1994e45e?q=80&w=300&auto=format&fit=crop",
        rating: 4.9,
        reviews: 64,
        cert: "소방산업기술원(KFI) 형식승인",
        badge: "B2B 추천",
        desc: "화재 연기 발생 즉시 자체 경보음과 함께 IoT 네트워크로 무선 신호를 전송하여 스마트폰 앱 및 관리실로 비상 알람을 발송하는 고성능 무선 감지기입니다.",
        specs: {
            "감지 방식": "광전식 (연기식 2종)",
            "배터리 수명": "리튬 배터리 내장 (최대 10년 대기)",
            "통신 규격": "LoRa / Wi-Fi 무선연동 모듈 내장",
            "경보 음량": "85dB 이상 (1m 거리 기준)"
        }
    },
    {
        id: "p5",
        name: "가스 차단용 전면 방독면",
        category: "ppe",
        price: 142000,
        image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=300&auto=format&fit=crop",
        rating: 4.8,
        reviews: 32,
        cert: "KCs 검정합격필",
        badge: "SPECIAL",
        desc: "고농도 유기화합물 및 할로겐 가스 정화가 가능한 이중 정화통 구조의 전면형 방독면으로, 안면 밀착성과 넓은 와이드 뷰를 동시에 제공합니다.",
        specs: {
            "안면부 타입": "전면형 (Full Facepiece)",
            "정화통 타입": "유기화합물/독성 가스 겸용 (교체식)",
            "시야각": "180도 파노라마 와이드 뷰",
            "무게": "420g (정화통 제외)"
        }
    },
    {
        id: "p6",
        name: "안전벨트 일체형 전신 그네 Harness",
        category: "ppe",
        price: 95000,
        image: "https://images.unsplash.com/photo-1508849789987-4e5333c12b78?q=80&w=300&auto=format&fit=crop",
        rating: 4.7,
        reviews: 29,
        cert: "KCs 안전인증필",
        badge: "인기",
        desc: "충격 흡수 쇽압소버가 내장된 이중 로프와 고장력 알루미늄 원터치 버클을 장착하여 추락 방지 및 유사시 충격을 전신에 골고루 분산시킵니다.",
        specs: {
            "웨빙 재질": "고강도 폴리에스터 45mm 두께",
            "쇽압소버": "듀얼 에너지가 흡수 랜야드 일체형",
            "연결 훅": "경량 알루미늄 60mm 대구경 훅 2개",
            "허용 하중": "최대 140kg 이하"
        }
    },
    {
        id: "p7",
        name: "자동 차광 용접면 (WeldShield)",
        category: "site",
        price: 118000,
        image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=300&auto=format&fit=crop",
        rating: 4.6,
        reviews: 19,
        cert: "CE / ANSI 인증",
        badge: "NEW",
        desc: "용접 아크 불꽃 발생 즉시 1/25,000초만에 자동으로 유해 광선을 완벽하게 차단하며 가벼운 헤드기어 설계로 목 피로를 줄였습니다.",
        specs: {
            "차광 속도": "1/25,000초",
            "차광 상태": "DIN 9 ~ 13 (디지털 가변 조절)",
            "감지 센서": "고감도 광학 센서 4개 독립 작동",
            "보조 전원": "솔라 태양전지 패널 + 교체식 리튬 전지"
        }
    },
    {
        id: "p8",
        name: "LED 경광 솔라 라바콘 750",
        category: "site",
        price: 32000,
        image: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=300&auto=format&fit=crop",
        rating: 4.5,
        reviews: 54,
        cert: "국토교통부 표준 규격",
        badge: "B2B 추천",
        desc: "고휘도 반사 시트와 상단 태양광 충전식 LED 경광등이 하나로 결합되어, 야간 도로 및 어두운 현장에서 작업자 보호와 차량 통제 능력이 뛰어납니다.",
        specs: {
            "콘 높이": "750mm (표준 규격)",
            "몸체 재질": "고탄성 특수 우레탄 (차량 충돌 시 깨지지 않고 복원)",
            "경광등 전원": "태양광 충전 (상단 조도 센서로 야간 자동 깜빡임)",
            "가시 거리": "야간 300m 이상 식별 가능"
        }
    },
    {
        id: "p9",
        name: "화학 유해물질 보호복 Level C",
        category: "ppe",
        price: 68000,
        image: "https://images.unsplash.com/photo-1618042164219-62c820f10723?q=80&w=300&auto=format&fit=crop",
        rating: 4.8,
        reviews: 21,
        cert: "KCs 3형식/4형식 검정인증",
        badge: "SPECIAL",
        desc: "염산, 황산 등 액체 화학 물질 분사 및 극미세 분진 투과 방지 성능이 우수한 고밀도 특수 필름 라미네이트 재질의 화학용 전신 보호복입니다.",
        specs: {
            "보호 등급": "Type 3, 4, 5, 6 적합 형식 인증",
            "재질 구조": "부직포 원단 + 고장벽 장벽 라미네이트 필름 씰링",
            "제공 사이즈": "L (170-176cm), XL (176-182cm), XXL (182-188cm)",
            "중량": "착용 무게 약 320g의 가벼운 설계"
        }
    },
    {
        id: "p10",
        name: "초경량 LED 반사 안전조끼 (USB형)",
        category: "site",
        price: 24000,
        image: "https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=300&auto=format&fit=crop",
        rating: 4.6,
        reviews: 43,
        cert: "안전보건공단 표준규격 필",
        badge: "BEST",
        desc: "초고휘도 반사 필름 테이프와 액티브 LED 발광 라인이 융합되어, 야간 도로 공사 또는 고밀도 물류창고에서 보행 작업자의 안전 시인성을 확보합니다.",
        specs: {
            "원단 재질": "고강도 에어 메시 (뛰어난 통풍 효과)",
            "LED 모드": "3모드 제어 (빠른 깜빡임, 느린 깜빡임, 지속 점등)",
            "전원방식": "AAA 건전지 2개 또는 소형 보조배터리 연결",
            "피팅 범위": "옆면 버클 조절로 프리 사이즈 피팅 가능"
        }
    },
    {
        id: "p11",
        name: "스마트 이산화탄소 소화기 3kg",
        category: "fire",
        price: 89000,
        image: "https://images.unsplash.com/photo-1600697395593-e9dc66797b43?q=80&w=300&auto=format&fit=crop",
        rating: 4.9,
        reviews: 72,
        cert: "KFI 소방검정 형식승인필",
        badge: "필수",
        desc: "이산화탄소(CO2)를 방출하여 질식 소화하는 장비로, 분말 가루 등 잔여 오염 찌꺼기가 남지 않아 전자 공장이나 서버실에 반드시 필요한 고급 소화기입니다.",
        specs: {
            "약제 용량": "액화 탄산가스 (CO2) 3kg",
            "적용 화재": "B급 (유류화재) 및 C급 (전기화재) 전용 소화",
            "방출 성능": "연속 방사 시간 약 15초 / 유효 사거리 2 ~ 3m",
            "용기 재질": "고온 고압 견디는 틈새 없는 심리스 크롬 몰리브덴강"
        }
    }
];

// 2. Industry PPE recommendation rules
const INDUSTRY_RECOMMENDATIONS = {
    construction: {
        badge: "건설 및 토목 현장",
        productIds: ["p1", "p2", "p6"]
    },
    chemical: {
        badge: "화학 및 바이오 실험실",
        productIds: ["p3", "p5", "p9"]
    },
    logistics: {
        badge: "제조 및 물류 가공",
        productIds: ["p1", "p2", "p10"]
    },
    firefighting: {
        badge: "소방 및 재난 안전",
        productIds: ["p4", "p5", "p11"]
    }
};

// 3. Cart State Management
let cart = [];

// Initialize application state
document.addEventListener("DOMContentLoaded", () => {
    // Check and load stored cart
    const storedCart = localStorage.getItem("safeguard_cart");
    if (storedCart) {
        try {
            cart = JSON.parse(storedCart);
        } catch (e) {
            cart = [];
        }
    }

    // Initialize UI parts
    initHeaderScroll();
    initMobileNav();
    initCatalog();
    initPPESelector();
    initCartDrawer();
    initQuickView();
    initInquiryForms();
    updateCartUI();

    // Initialize Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});

// ==========================================================================
// 1. Header scroll effect
// ==========================================================================
function initHeaderScroll() {
    const header = document.getElementById("mainHeader");
    const navLinks = document.querySelectorAll(".nav-link");
    
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("shrink");
        } else {
            header.classList.remove("shrink");
        }
        
        // Basic Scroll Spy for Nav links
        let currentSectionId = "hero";
        const sections = document.querySelectorAll("section");
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            const height = sec.offsetHeight;
            if (window.scrollY >= top && window.scrollY < top + height) {
                currentSectionId = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    });
}

// Mobile Nav Toggle
function initMobileNav() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileClose = document.getElementById("mobileClose");
    const mobileNav = document.getElementById("mobileNav");
    const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

    if (menuToggle && mobileClose && mobileNav) {
        menuToggle.addEventListener("click", () => {
            mobileNav.classList.add("active");
        });
        
        mobileClose.addEventListener("click", () => {
            mobileNav.classList.remove("active");
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener("click", () => {
                mobileNav.classList.remove("active");
            });
        });
    }
}

// ==========================================================================
// 2. Catalog (Search, filter, sort)
// ==========================================================================
let activeCategory = "all";
let searchKeyword = "";
let currentSort = "popular";

function initCatalog() {
    const filterButtons = document.querySelectorAll("#catalogFilters .tab-btn");
    const searchInput = document.getElementById("searchInput");
    const sortSelect = document.getElementById("sortSelect");

    // Category Tabs Filter
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category");
            renderProducts();
        });
    });

    // Search input handler
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchKeyword = e.target.value.toLowerCase().trim();
            renderProducts();
        });
    }

    // Sort Handler
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            currentSort = e.target.value;
            renderProducts();
        });
    }

    // Initial render
    renderProducts();

    // Footer Quick Link Category Filters
    const footerCatLinks = document.querySelectorAll(".footer-links-column a[data-filter]");
    footerCatLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const cat = link.getAttribute("data-filter");
            const targetBtn = document.querySelector(`#catalogFilters .tab-btn[data-category="${cat}"]`);
            if (targetBtn) {
                targetBtn.click();
            }
        });
    });
}

function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const noResults = document.getElementById("noResultsMsg");
    if (!grid) return;

    // Filter Products
    let filtered = PRODUCTS.filter(prod => {
        const matchesCategory = activeCategory === "all" || prod.category === activeCategory;
        const matchesSearch = prod.name.toLowerCase().includes(searchKeyword) || 
                              prod.desc.toLowerCase().includes(searchKeyword) || 
                              prod.cert.toLowerCase().includes(searchKeyword);
        return matchesCategory && matchesSearch;
    });

    // Sort Products
    if (currentSort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    } else { // default: popular (sort by reviews count desc / rating desc)
        filtered.sort((a, b) => (b.reviews * b.rating) - (a.reviews * a.rating));
    }

    // Clear Grid
    grid.innerHTML = "";

    if (filtered.length === 0) {
        noResults.style.display = "block";
        grid.style.display = "none";
    } else {
        noResults.style.display = "none";
        grid.style.display = "grid";

        // Render Cards
        filtered.forEach(prod => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.innerHTML = `
                <div class="product-card-img" onclick="openProductQuickView('${prod.id}')" style="cursor: pointer;">
                    <img src="${prod.image}" alt="${prod.name}">
                    ${prod.badge ? `<span class="product-badge">${prod.badge}</span>` : ''}
                    <span class="product-cert">${prod.cert}</span>
                </div>
                <div class="product-card-body">
                    <div class="product-meta">
                        <span class="product-cat">${prod.category === 'ppe' ? '개인보호구' : prod.category === 'fire' ? '소방방재' : '현장용품'}</span>
                        <span class="product-rating">
                            <i data-lucide="star" style="fill: var(--color-secondary); stroke: var(--color-secondary); width: 14px; height: 14px;"></i> 
                            ${prod.rating} (${prod.reviews})
                        </span>
                    </div>
                    <h3 class="product-title" onclick="openProductQuickView('${prod.id}')" style="cursor: pointer;">${prod.name}</h3>
                    <p class="product-desc">${prod.desc}</p>
                    <div class="product-price-row">
                        <span class="product-price">${prod.price.toLocaleString()}원</span>
                        <div class="product-actions">
                            <button class="action-btn-circle add-cart" onclick="addToCart('${prod.id}')" aria-label="장바구니 담기">
                                <i data-lucide="shopping-cart" style="width: 18px; height: 18px;"></i>
                            </button>
                            <button class="action-btn-circle" onclick="openProductQuickView('${prod.id}')" aria-label="상세 보기">
                                <i data-lucide="eye" style="width: 18px; height: 18px;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Refresh icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ==========================================================================
// 3. Smart PPE Selector (Quiz)
// ==========================================================================
let selectedIndustry = "construction";

function initPPESelector() {
    const cards = document.querySelectorAll(".industry-card");
    const addAllBtn = document.getElementById("addAllRecommended");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            cards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            selectedIndustry = card.getAttribute("data-industry");
            renderRecommendations();
        });
    });

    if (addAllBtn) {
        addAllBtn.addEventListener("click", () => {
            const rule = INDUSTRY_RECOMMENDATIONS[selectedIndustry];
            if (rule) {
                rule.productIds.forEach(id => {
                    addToCart(id, false); // add silently
                });
                showToast("추천 안전장비 세트가 장바구니에 담겼습니다.", "success");
                updateCartUI();
            }
        });
    }

    renderRecommendations();
}

function renderRecommendations() {
    const grid = document.getElementById("recommendedProductsGrid");
    const badge = document.getElementById("industryBadge");
    if (!grid || !badge) return;

    const rule = INDUSTRY_RECOMMENDATIONS[selectedIndustry];
    if (!rule) return;

    badge.innerText = rule.badge;
    grid.innerHTML = "";

    // Find and render matching products
    rule.productIds.forEach(id => {
        const prod = PRODUCTS.find(p => p.id === id);
        if (prod) {
            const recCard = document.createElement("div");
            recCard.className = "rec-item-card";
            recCard.innerHTML = `
                <div class="rec-item-img" onclick="openProductQuickView('${prod.id}')" style="cursor: pointer;">
                    <img src="${prod.image}" alt="${prod.name}">
                </div>
                <div class="rec-item-details">
                    <div>
                        <div class="rec-item-name" onclick="openProductQuickView('${prod.id}')" style="cursor: pointer;">${prod.name}</div>
                        <div class="rec-item-spec">${prod.cert} / ${Object.keys(prod.specs)[0]}: ${Object.values(prod.specs)[0]}</div>
                    </div>
                    <div class="rec-item-price-row">
                        <span class="rec-item-price">${prod.price.toLocaleString()}원</span>
                        <button class="rec-add-btn" onclick="addToCart('${prod.id}')" aria-label="추천 장비 담기">
                            <i data-lucide="plus" style="width: 16px; height: 16px;"></i>
                        </button>
                    </div>
                </div>
            `;
            grid.appendChild(recCard);
        }
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ==========================================================================
// 4. Cart Drawer System
// ==========================================================================
function initCartDrawer() {
    const trigger = document.getElementById("cartTrigger");
    const close = document.getElementById("cartClose");
    const overlay = document.getElementById("cartOverlay");
    const drawer = document.getElementById("cartDrawer");
    const browseBtn = document.getElementById("browseFromCart");

    const openCart = () => {
        drawer.classList.add("active");
        overlay.classList.add("active");
    };

    const closeCart = () => {
        drawer.classList.remove("active");
        overlay.classList.remove("active");
    };

    if (trigger) trigger.addEventListener("click", openCart);
    if (close) close.addEventListener("click", closeCart);
    if (overlay) overlay.addEventListener("click", closeCart);
    if (browseBtn) browseBtn.addEventListener("click", closeCart);
}

// Global Cart Actions
window.addToCart = function(productId, showNotification = true) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ product, quantity: 1 });
    }

    localStorage.setItem("safeguard_cart", JSON.stringify(cart));
    updateCartUI();

    if (showNotification) {
        showToast(`[${product.name}] 상품이 장바구니에 담겼습니다.`, "success");
    }
};

window.updateCartQty = function(productId, delta) {
    const item = cart.find(item => item.product.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.product.id !== productId);
    }

    localStorage.setItem("safeguard_cart", JSON.stringify(cart));
    updateCartUI();
};

window.removeFromCart = function(productId) {
    const item = cart.find(item => item.product.id === productId);
    cart = cart.filter(i => i.product.id !== productId);
    localStorage.setItem("safeguard_cart", JSON.stringify(cart));
    updateCartUI();
    if (item) {
        showToast(`[${item.product.name}] 상품이 장바구니에서 삭제되었습니다.`, "normal");
    }
};

function updateCartUI() {
    const cartCount = document.getElementById("cartCount");
    const drawerCount = document.getElementById("cartDrawerCount");
    const itemsList = document.getElementById("cartItemsList");
    const emptyState = document.getElementById("cartEmptyState");
    const footer = document.getElementById("cartDrawerFooter");
    const summaryItems = document.getElementById("summaryTotalItems");
    const summaryPrice = document.getElementById("summaryTotalPrice");

    const totalQty = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    // Update Counts
    if (cartCount) cartCount.innerText = totalQty;
    if (drawerCount) drawerCount.innerText = `${totalQty}개`;

    if (!itemsList) return;

    if (cart.length === 0) {
        itemsList.style.display = "none";
        emptyState.style.display = "flex";
        if (footer) footer.style.display = "none";
    } else {
        itemsList.style.display = "flex";
        emptyState.style.display = "none";
        if (footer) footer.style.display = "block";

        // Render items
        itemsList.innerHTML = "";
        cart.forEach(item => {
            const element = document.createElement("div");
            element.className = "cart-item";
            element.innerHTML = `
                <div class="cart-item-img" onclick="openProductQuickView('${item.product.id}')" style="cursor: pointer;">
                    <img src="${item.product.image}" alt="${item.product.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name" onclick="openProductQuickView('${item.product.id}')" style="cursor: pointer;">${item.product.name}</div>
                    <div class="cart-item-price">${(item.product.price * item.quantity).toLocaleString()}원</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQty('${item.product.id}', -1)" aria-label="수량 감소">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty('${item.product.id}', 1)" aria-label="수량 증가">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart('${item.product.id}')" aria-label="삭제">
                    <i data-lucide="trash-2" style="width: 16px; height: 16px;"></i>
                </button>
            `;
            itemsList.appendChild(element);
        });

        // Update Footers
        if (summaryItems) summaryItems.innerText = `${totalQty}개`;
        if (summaryPrice) summaryPrice.innerText = `${totalPrice.toLocaleString()}원`;
    }

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ==========================================================================
// 5. Product Quick View Modal
// ==========================================================================
function initQuickView() {
    const overlay = document.getElementById("quickViewOverlay");
    const modal = document.getElementById("quickViewModal");
    const close = document.getElementById("quickViewClose");

    const closeModal = () => {
        modal.classList.remove("active");
        overlay.classList.remove("active");
    };

    if (close) close.addEventListener("click", closeModal);
    if (overlay) overlay.addEventListener("click", closeModal);
}

window.openProductQuickView = function(productId) {
    const prod = PRODUCTS.find(p => p.id === productId);
    if (!prod) return;

    const content = document.getElementById("quickViewContent");
    const overlay = document.getElementById("quickViewOverlay");
    const modal = document.getElementById("quickViewModal");

    if (!content || !overlay || !modal) return;

    // Spec list creation
    let specRows = "";
    for (const [key, val] of Object.entries(prod.specs)) {
        specRows += `
            <div class="modal-spec-item">
                <span class="spec-name">${key}</span>
                <span class="spec-val">${val}</span>
            </div>
        `;
    }

    content.innerHTML = `
        <div class="modal-img-wrapper">
            <img src="${prod.image}" alt="${prod.name}">
        </div>
        <div class="modal-details">
            <span class="modal-cat">${prod.category === 'ppe' ? '개인 보호장구' : prod.category === 'fire' ? '소방방재' : '현장 안전용품'}</span>
            <h3 class="modal-title">${prod.name}</h3>
            
            <div class="modal-rating-row">
                <span class="modal-rating">
                    <i data-lucide="star" style="fill: var(--color-secondary); stroke: var(--color-secondary); width: 16px; height: 16px;"></i> 
                    ${prod.rating} (${prod.reviews}개의 리뷰)
                </span>
                <span class="modal-cert-badge">${prod.cert}</span>
            </div>

            <div class="modal-price">${prod.price.toLocaleString()}원</div>
            
            <p class="modal-desc">${prod.desc}</p>

            <div class="modal-specs">
                <h4>상세 규격 및 기능</h4>
                <div class="modal-specs-list">
                    ${specRows}
                </div>
            </div>

            <div class="modal-actions">
                <button class="btn btn-primary btn-glow" onclick="addToCart('${prod.id}'); document.getElementById('quickViewClose').click();" style="flex: 1.5;">
                    <i data-lucide="shopping-cart"></i> 장바구니 담기
                </button>
                <button class="btn btn-secondary" onclick="document.getElementById('quickViewClose').click();" style="flex: 1;">
                    창 닫기
                </button>
            </div>
        </div>
    `;

    // Show modal
    overlay.classList.add("active");
    modal.classList.add("active");

    if (window.lucide) {
        window.lucide.createIcons();
    }
};

// ==========================================================================
// 6. Direct Inquiry Forms Handling
// ==========================================================================
function initInquiryForms() {
    const directForm = document.getElementById("directInquiryForm");
    const cartForm = document.getElementById("cartQuoteForm");
    const cartOverlay = document.getElementById("cartOverlay");
    const cartDrawer = document.getElementById("cartDrawer");

    // Main Contact Form
    if (directForm) {
        directForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Get values
            const name = document.getElementById("clientName").value;
            const company = document.getElementById("companyName").value;
            const contact = document.getElementById("clientContact").value;
            const email = document.getElementById("clientEmail").value;
            const type = document.getElementById("inquiryType").value;
            const message = document.getElementById("message").value;

            // Trigger success dialog/toast
            showToast(`${company} (${name} 담당자님)의 문의 접수가 완료되었습니다.`, "success");
            directForm.reset();
        });
    }

    // Cart Quote Request Form
    if (cartForm) {
        cartForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            if (cart.length === 0) {
                showToast("장바구니가 비어 있습니다. 견적을 신청할 상품을 담아주세요.", "normal");
                return;
            }

            const company = document.getElementById("cartCompanyName").value;
            const contact = document.getElementById("cartContact").value;

            // Format items text
            const itemsText = cart.map(item => `- ${item.product.name} (수량: ${item.quantity}개)`).join("\n");
            const totalPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

            // Simulation of submission
            showToast(`${company} 현장의 견적 신청(${cart.length}개 품목)이 전송되었습니다.`, "success");
            
            // Clear cart
            cart = [];
            localStorage.removeItem("safeguard_cart");
            updateCartUI();
            cartForm.reset();

            // Close Drawer
            if (cartDrawer && cartOverlay) {
                cartDrawer.classList.remove("active");
                cartOverlay.classList.remove("active");
            }
        });
    }
}

// ==========================================================================
// 7. Toast Notification Utility
// ==========================================================================
function showToast(message, type = "success") {
    const container = document.getElementById("toastContainer");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast ${type === 'success' ? 'success' : ''}`;
    
    const iconName = type === 'success' ? 'check-circle' : 'info';
    
    toast.innerHTML = `
        <i data-lucide="${iconName}"></i>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Refresh Icons inside toast
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // Trigger animation
    setTimeout(() => {
        toast.classList.add("show");
    }, 50);

    // Remove Toast after duration
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 400);
    }, 3500);
}
