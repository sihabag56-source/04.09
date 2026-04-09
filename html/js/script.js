/* ========================================================================= */
/* --- 교보문고 메인 화면 자바스크립트 전체 코드 --- */
/* ========================================================================= */

document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. 데이터 모음 ---
    const mainBannerData = [ { imgSrc: './img/mainbanner/banner_1.jpg', alt: '메인 배너 1' }, { imgSrc: './img/mainbanner/banner_2.jpg', alt: '메인 배너 2' }, { imgSrc: './img/mainbanner/banner_3.jpg', alt: '메인 배너 3' }, { imgSrc: './img/mainbanner/banner_4.jpg', alt: '메인 배너 4' }, { imgSrc: './img/mainbanner/banner_5.jpg', alt: '메인 배너 5' }, { imgSrc: './img/mainbanner/banner_6.jpg', alt: '메인 배너 6' }, { imgSrc: './img/mainbanner/banner_7.jpg', alt: '메인 배너 7' }, { imgSrc: './img/mainbanner/banner_8.jpg', alt: '메인 배너 8' }, { imgSrc: './img/mainbanner/banner_9.jpg', alt: '메인 배너 9' }, { imgSrc: './img/mainbanner/banner_10.jpg', alt: '메인 배너 10' } ];
    const sideBannerData = [ { imgSrc: './img/mainbanner/sidebanner_1.jpg', category: '오늘만 특가', title: '캐리어 파우치 10종세트', price: '오늘만 14,900원!' }, { imgSrc: './img/mainbanner/sidebanner_2.jpg', category: '오늘만 특가', title: '키링 미니맥스 보조베터리', price: '오늘만 32,900원!' }, { imgSrc: './img/mainbanner/sidebanner_3.jpg', category: '오늘만 특가', title: '우딕 3IN1 펜트레이', price: '오늘만 38,200원!~' }, { imgSrc: './img/mainbanner/sidebanner_4.jpg', category: '바로펀딩', title: 'K-시네마의 걸작', price: '김씨표류기 각본집' }, { imgSrc: './img/mainbanner/sidebanner_5.jpg', category: '바로펀딩', title: '모래판 위에서 피어나는 단단한 마음', price: '펀딩 진행중' } ];
    const iconMenuData = [ { iconClass: 'fa-solid fa-gift', title: '혜택·이벤트', color: '#5eb43e' }, { iconClass: 'fa-solid fa-percent', title: '오늘만특가', color: '#5eb43e' }, { iconClass: 'fa-solid fa-mobile-screen', title: 'APP혜택', color: '#333' }, { iconClass: 'fa-solid fa-credit-card', title: '기프트카드', color: '#333' }, { iconClass: 'fa-solid fa-book-open-reader', title: '바로출판', color: '#333' }, { iconClass: 'fa-solid fa-book', title: '이달의 책', color: '#333' }, { iconClass: 'fa-solid fa-pen-nib', title: '손글씨대회', color: '#5eb43e' }, { iconClass: 'fa-solid fa-box-open', title: '오늘의굿즈', color: '#333' }, { iconClass: 'fa-solid fa-star', title: '트렌드+', color: '#5eb43e' }, { iconClass: 'fa-solid fa-seedling', title: '책그리고꽃', color: '#333' } ];

    window.todaysChoiceData = [ 
        { category: '국내도서', img: './img/todays/1.webp', title: '박태웅의 AI 강의 2026', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: 'AI가 가져온 문명적 전환기에서 방향을 묻다', desc: '일상의 운영체제로 자리 잡은 AI 기술 흐름을 톺아보고, 그것이 가진 함의와 품고 있는 위험들을 통해 \'인간의 역할\'이라는 근본적인 질문을 정면으로 다룬다.', badge: '' },
        { category: '국내도서', img: './img/todays/2.webp', title: '다 모여 편의점', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '김영진 작가 \'편의점 시리즈\'신간', desc: '친구의 생일파티에 나만 초대받지 못했다면? 어린이들의 서운한 마음을 녹여줄 편의점 판타지 그림책이 다시 찾아왔다!.', badge: ''},
        { category: '국내도서', img: './img/todays/3.webp', title: '너의 나쁜 무리', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '최연소 이상문학상 대상 수상자, 예소연 소설집', desc: '위태로운 다인에 휩쓸려 버리는 우리의 결속, 유대, 애증에 대한 이야기. 불화가 만연한 시대에\'함께 살아간다는 것\'의 의미 그리고 가능성을 비춘다.', badge: ''},
        { category: '국내도서', img: './img/todays/4.webp', title: '비밀의 종이 울리면', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '제30회 창비 좋은 어린이책 고학년 대상작', desc: '『괭이부리말 아이들』 등을 발굴한 좋은 어린이책 신작. 과거와 현재가 교차하는 순간을 설득력 있게 담아내며, 어린이 시선으로 \'기억하는 일\'의 의미를 환기한다.', badge: '' },
        { category: '외국도서', img: './img/todays/5.webp', title: '1929', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '‼시장상황 파악에 강력추천‼', desc: 'AI와 투기, 그리고 대폭락과 상승장. 그 모든것을 이해하기 위한 필독서', badge: ''},
        { category: '외국도서', img: './img/todays/6.webp', title: 'We Do Not Part (영국판)', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '💖한강, 작별하지 않는다 영국판💖', desc: '한강작가 전미도서비평가협회상 수상', badge: ''},
        { category: '외국도서', img: './img/todays/7.webp', title: 'Projec Hail Mary', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '✨프로젝트 헤일메리 특별 이벤트✨', desc: '할인과 함께 원서로 먼저 만나보세요!', badge: ''},
        { category: '외국도서', img: './img/todays/8.webp', title: '平野と鍵浦 7', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '히라노와 카기우라 7권', desc: '같은 학교에서 가까워진 히라노와 카기우라. 일상 속 작은 변화와 선택의 순간들을 지나며, 서로를 향한 마음은 이전과는 다른 방향으로 움직이기 시작하는데...', badge: '' },
        { category: 'eBook', img: './img/todays/9.webp', title: '단다단. 19', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '최종 스테이지 돌입!', desc: '머릿속에 흘러들어론 과거?!', badge: '' },
        { category: 'eBook', img: './img/todays/10.webp', title: '삶으로 다시 날아오르기', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '\'매카처 철학상\' 수상 작가 빌헬름 슈비트 신작', desc: '\'더 높이 날아오르기 위해 낮은 곳까지 내려가야 하듯 시련은 성장을 위한 필연적 과정\'이라는 통찰이 담긴 책', badge: '' },
        { category: 'eBook', img: './img/todays/11.webp', title: '부모가 처음인 당신에게', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '심리극 상담 전문가 김영한 소장의 제안', desc: '부모가 처음인 이들이 아이를 키우면서 마주하는 마음 치유 솔루션', badge: '' },
        { category: 'eBook', img: './img/todays/12.webp', title: '감각의 정원', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '사랑은 왜 어느날 갑자기 낯설어지는가.', desc: '붙잡고 싶으면서 멀어지고 싶은 감정의 파동을 밀도 있게 그려낸 여섯 편의 단편들', badge: '' },
        { category: 'sam', img: './img/todays/13.webp', title: '조용한 회복', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '대화전문가 \'박재연\'의 띠뜻한 조언', desc: '인생의 고비가 찾아오는 상실로 흔들릴 때 나를 돌보는 연습을 시작해보세요', badge: '' },
        { category: 'sam', img: './img/todays/14.webp', title: '감정에 이름 붙이기', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '감정의 소용돌이에서 벗어나는 방법', desc: '감정을 휘둘리지 않는 삶은 생각을 알아차리는 것에서 시작됩니다.', badge: '' },
        { category: 'sam', img: './img/todays/15.webp', title: '로저 프라이', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '시대의 예술, 세기의 우정', desc: '버지니아 울프의 첫 번째 평전이자 마지막 출간작', badge: '' },
        { category: 'sam', img: './img/todays/16.webp', title: '업(WORK)', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '커리어 성장을 원하는 이들을 위한 필독서', desc: '내 \'업\'의 수준을 높여주는 프로들의 실전 멘토링', badge: '' },
        { category: '핫트랙스', img: './img/todays/17.webp', title: 'YAHO[투명 레드 LP]', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: 'Release On 2026.05.12', desc: '"YAHO"는 단순한 외침이 아니다. 청춘의 순간을 온전히 즐기고, 한계를 넘어 자신의 길을 걸어가겠다는 EK의 선언이다', badge: '' },
        { category: '핫트랙스', img: './img/todays/18.webp', title: '[UBI]유니볼원 P (0.38/0.5)', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '작고 귀여운 바디 디자인', desc: '소장 욕구 자극하는 미니 사이즈 전컬러 재입고', badge: '' },
        { category: '핫트랙스', img: './img/todays/19.webp', title: '[KAIST 박사 개발]닥터리 뽀모도르 스터디 타이머', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '집중까지 단 1초!', desc: '뇌과학으로 입증된 진짜 집중력 도구', badge: '' },
        { category: '핫트랙스', img: './img/todays/20.webp', title: '우딕 3IN1 펜드레이', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '읽고 쓰는 사람을 위한 오거나이저', desc: '필기구, 마스킹테으프, 독서기록장을 한 번에 정리하고 보관하세요', badge: '' },
        { category: '교보only', img: './img/todays/21.webp', title: 'sam 7.8 Plus 2nd', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '나를 만드는 모든 순간 sam 7.8 Plus 2nd', desc: '책을 닮은 그리고 담은 완벽한 7.8인치 화면, 태블릿 하나로 완성하는 책장', badge: '' },
        { category: '교보only', img: './img/todays/22.webp', title: '파란 마음 북커버', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '오롯이 책을 읽을 자유', desc: '북커버를 씌우는 것이 드러내지 않음으로써 이 작은 자유를 선물해 줄 것입니다.', badge: '' },                
        { category: '교보only', img: './img/todays/23.webp', title: 'The Scent of Page : 차량용 방향제 리필', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: 'Fresh Herbal', desc: '생명력 넘지는 울창한 나무숲을 거니는 듯한 향기.', badge: '' },                
        { category: '교보only', img: './img/todays/24.webp', title: '[교보문고 단독]미드나잇 살롱 - 문 닫힌 미술관으로의 초대 : 마리 로랑생 展 with 이지안 도슨트', subTitleIcon: 'fa-solid fa-comment-dots', subTitle: '교보문고 단독! 프라이빗 도슨트', desc: '마이아트뮤지엄 4월 신규 전시 <마리 로랑생 : 무지개 위의 춤>', badge: '' } 
    ];

    const fiveLetterData = [
        { img: './img/five/1.webp', title: '정오의 총알' },
        { img: './img/five/2.webp', title: '농담과 반복' },
        { img: './img/five/3.webp', title: '산다는 슬픔' },
        { img: './img/five/4.webp', title: '느슨한 균형' },
        { img: './img/five/5.webp', title: '고요한 읽기' },
        { img: './img/five/6.webp', title: '다정한 기세' },
        { img: './img/five/7.webp', title: '인생의 베일' },
        { img: './img/five/8.webp', title: '사나운 애착' },
        { img: './img/five/9.webp', title: '영화의 언어' },
        { img: './img/five/10.webp', title: '영감의 공간' }
    ];

    const publisherData = [
        { img: './img/pub/1.jpg', title: '10대를 위한 불안 세대' },
        { img: './img/pub/2.jpg', title: '다녀왔습니다!: 실리콘밸리, 워싱턴 D.C. 그리고 텍사스' },
        { img: './img/pub/3.jpg', title: '카프네' },
        { img: './img/pub/4.jpg', title: '나의 완벽한 장례식' },
        { img: './img/pub/5.jpg', title: '명료함' },
        { img: './img/pub/6.jpg', title: '돈 찌는 체질' }
    ];

    // ★ [안전장치] 메인 페이지에만 있는 요소가 있을 때만 렌더링을 실행합니다!
    if (document.getElementById('main-swiper-wrapper')) {
        renderMainSlides(mainBannerData, 'main-swiper-wrapper');
        renderSideSlides(sideBannerData, 'side-swiper-wrapper');
        renderIconSlides(iconMenuData, 'icon-menu-wrapper');
        updateMainView(0); 
        renderTodaysSlides(window.todaysChoiceData, 'todays-swiper-wrapper');
        renderFiveLetterSlides(fiveLetterData, 'five-letter-wrapper');
        renderPublisherSlides(publisherData, 'publisher-wrapper');
        
        initSwipers(); // 슬라이더 설정도 메인 페이지에서만 실행
    }

    // ★ [핵심] 스크롤 헤더 기능은 페이지 상관없이 무조건 실행합니다!
    initStickyHeader(); 
});

/* ========================================================================= */
/* --- 렌더링(화면 그리기) 함수들 (링크 추가 & 레이아웃 깨짐 복구) --- */
/* ========================================================================= */

function renderMainSlides(dataArray, containerId) { 
    const el = document.getElementById(containerId);
    if(el) el.innerHTML = dataArray.map(item => `<div class="swiper-slide"><a href="detail.html"><img src="${item.imgSrc}" alt="${item.alt}"></a></div>`).join(''); 
}

function renderSideSlides(dataArray, containerId) { 
    const el = document.getElementById(containerId);
    if(el) el.innerHTML = dataArray.map(item => `
        <div class="swiper-slide side-item-wrap">
            <a href="detail.html" style="display:block; text-decoration:none; color:inherit; width:100%; height:100%;">
                <div class="side-img-area"><img src="${item.imgSrc}" alt="${item.title}"></div>
                <div class="side-text-area">
                    <span class="side-category">${item.category}</span>
                    <h3 class="side-title">${item.title}</h3>
                    <p class="side-price">${item.price}</p>
                </div>
            </a>
        </div>
    `).join(''); 
}

function renderIconSlides(dataArray, containerId) { 
    const el = document.getElementById(containerId);
    if(el) el.innerHTML = dataArray.map(item => `<div class="swiper-slide"><a href="#" class="icon-item"><div class="icon-box"><i class="${item.iconClass}" style="color: ${item.color};"></i></div><span class="icon-title">${item.title}</span></a></div>`).join(''); 
}

function updateMainView(index) {
    const item = window.todaysChoiceData[index];
    const mainView = document.getElementById('todays-main-view');
    if(!mainView || !item) return;

    mainView.style.opacity = 0;
    setTimeout(() => {
        mainView.innerHTML = `
            <a href="detail.html" style="display:flex; width:100%; text-decoration:none; color:inherit;">
                <div class="main-img-box"><img src="${item.img}" alt="${item.title}"></div>
                <div class="main-text-box">
                    <h3 class="t-title">${item.title}</h3>
                    <p class="t-subtitle"><i class="${item.subTitleIcon}"></i> ${item.subTitle}</p>
                    <p class="t-desc">${item.desc}</p>
                </div>
            </a>
        `;
        mainView.style.opacity = 1;
    }, 150);
}

function renderTodaysSlides(dataArray, containerId) {
    const el = document.getElementById(containerId);
    if(el) el.innerHTML = dataArray.map(item => `
        <div class="swiper-slide sub-item-box">
            <a href="detail.html" style="display:block;">
                <img src="${item.img}" alt="${item.title}">
                ${item.badge ? `<div class="sub-badge">${item.badge}</div>` : ''}
            </a>
        </div>
    `).join('');
}

function renderFiveLetterSlides(dataArray, containerId) {
    const wrapper = document.getElementById(containerId);
    if(wrapper) {
        wrapper.innerHTML = dataArray.map(item => `
            <div class="swiper-slide five-item-box">
                <a href="detail.html" style="display:block; text-decoration:none; color:inherit;">
                    <div class="five-img-box"><img src="${item.img}" alt="${item.title}"></div>
                    <p class="five-title">${item.title}</p>
                </a>
            </div>
        `).join('');
    }
}

function renderPublisherSlides(dataArray, containerId) {
    const wrapper = document.getElementById(containerId);
    if(wrapper) {
        wrapper.innerHTML = dataArray.map(item => `
            <div class="swiper-slide pub-item-box">
                <a href="detail.html" style="display:block; text-decoration:none; color:inherit;">
                    <div class="pub-img-box"><img src="${item.img}" alt="${item.title}"></div>
                    <p class="pub-title">${item.title}</p>
                </a>
            </div>
        `).join('');
    }
}

/* ========================================================================= */
/* --- Swiper (슬라이더 애니메이션) 설정 --- */
/* ========================================================================= */

function initSwipers() {
    const mainSwiper = new Swiper('.main-slider', { loop: true, speed: 800, autoplay: { delay: 4000, disableOnInteraction: false }, pagination: { el: '.main-pagination', type: 'fraction', renderFraction: function (currentClass, totalClass) { return '<span class="' + currentClass + '"></span> - <span class="' + totalClass + '"></span>'; } }, navigation: { nextEl: '.next-btn', prevEl: '.prev-btn' }, observer: true, observeParents: true });
    const playPauseBtn = document.querySelector('.play-pause-btn');
    if (playPauseBtn) { let isPlaying = true; playPauseBtn.addEventListener('click', function() { const playPauseIcon = playPauseBtn.querySelector('i'); if (isPlaying) { mainSwiper.autoplay.stop(); playPauseIcon.classList.replace('fa-pause', 'fa-play'); } else { mainSwiper.autoplay.start(); playPauseIcon.classList.replace('fa-play', 'fa-pause'); } isPlaying = !isPlaying; }); }

    new Swiper('.side-banner', { loop: true, allowTouchMove: true, grabCursor: true, observer: true, observeParents: true, pagination: { el: '.side-pagination', clickable: true } });
    new Swiper('.icon-slider', { loop: true, slidesPerView: 10, spaceBetween: 48, speed: 800, autoplay: { delay: 3000, disableOnInteraction: false }, observer: true, observeParents: true });

    const todaysSwiper = new Swiper('.todays-slider', {
        loop: true, slidesPerView: 3, spaceBetween: 15, speed: 600,
        navigation: { nextEl: '.todays-next', prevEl: '.todays-prev' },
        on: {
            slideChange: function () {
                const realIndex = this.realIndex;
                updateMainView(realIndex); 
                const currentData = window.todaysChoiceData[realIndex];
                if(currentData && currentData.category) {
                    const tabs = document.querySelectorAll('.category-list li');
                    tabs.forEach(tab => {
                        if(tab.innerText.trim() === currentData.category) {
                            tab.classList.add('active');
                        } else {
                            tab.classList.remove('active');
                        }
                    });
                }
            }
        }
    });

    const categoryTabs = document.querySelectorAll('.category-list li');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetCategory = this.innerText.trim();
            const targetIndex = window.todaysChoiceData.findIndex(item => item.category === targetCategory);
            if(targetIndex !== -1) {
                todaysSwiper.slideToLoop(targetIndex); 
            }
        });
    });

    new Swiper('.five-letter-slider', {
        slidesPerView: 6,      
        slidesPerGroup: 4,     
        spaceBetween: 20,      
        speed: 600,            
        navigation: { nextEl: '.five-next', prevEl: '.five-prev' } 
    });

    new Swiper('.publisher-slider', {
        slidesPerView: 6,      
        spaceBetween: 20,      
        allowTouchMove: false  
    });
}

/* ========================================================================= */
/* --- 스크롤 감지 (스티키 헤더) '유령 박스' --- */
/* ========================================================================= */

function initStickyHeader() {
    const header = document.querySelector('.kyobo-header');
    if (!header) return; // 헤더가 없으면 에러 방지

    const topBanner = document.querySelector('.top-event-banner');
    
    const ghostBox = document.createElement('div');
    ghostBox.style.display = 'none';
    header.parentNode.insertBefore(ghostBox, header);

    window.addEventListener('scroll', function() {
        const topBannerHeight = topBanner ? topBanner.offsetHeight : 0;
        
        if (window.scrollY > topBannerHeight) {
            if (!header.classList.contains('fixed')) {
                ghostBox.style.height = header.offsetHeight + 'px';
                ghostBox.style.display = 'block';
                header.classList.add('fixed');
            }
        } else {
            if (header.classList.contains('fixed')) {
                ghostBox.style.display = 'none';
                header.classList.remove('fixed');
            }
        }
    });
}

/* ========================================================================= */
/* --- 상세 페이지: 책 표지 이미지 슬라이더 기능 --- */
/* ========================================================================= */

// 화면의 요소들 가져오기
const detailMainImg = document.getElementById('detail-main-img');
const currentImgNum = document.getElementById('current-img-num');
const btnPrevImg = document.querySelector('.btn-prev-img');
const btnNextImg = document.querySelector('.btn-next-img');

// 상세 페이지에 요소들이 있을 때만 작동하도록 안전장치
if (detailMainImg && btnPrevImg && btnNextImg) {
    
    // ★ 여기에 나머지 3장(총 4장)의 이미지 경로를 적어줍니다! ★
    const coverImages = [
        './img/todays/1.webp', // 1번 이미지 (현재 표지)
        './img/todays/1-2.jpg', // 2번 이미지
        './img/todays/1-3.jpg', // 3번 이미지
    ];
    
    let currentIndex = 0; // 현재 보여지는 이미지 순서 (0부터 시작)

    // 이미지를 바꿔주는 함수
    function updateCoverImage(index) {
        // 1. 이미지 주소 바꿔치기
        detailMainImg.src = coverImages[index];
        // 2. 하단 숫자 업데이트 (예: 1 -> 01, 2 -> 02)
        currentImgNum.innerText = '0' + (index + 1);
    }

    // 왼쪽 화살표(<) 클릭 시
    btnPrevImg.addEventListener('click', function() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = coverImages.length - 1; // 1번에서 누르면 4번으로 이동
        }
        updateCoverImage(currentIndex);
    });

    // 오른쪽 화살표(>) 클릭 시
    btnNextImg.addEventListener('click', function() {
        currentIndex++;
        if (currentIndex >= coverImages.length) {
            currentIndex = 0; // 4번에서 누르면 1번으로 이동
        }
        updateCoverImage(currentIndex);
    });
}

/* ========================================================================= */
/* --- 상세 페이지: 탭 메뉴 스크롤 스파이 & 헤더 겹침 완벽 방지 --- */
/* ========================================================================= */

const detailTabs = document.querySelectorAll('.detail-tab-menu li');
const tabLinks = document.querySelectorAll('.detail-tab-menu li a');
const sections = document.querySelectorAll('.content-left section[id]'); // 본문의 섹션들 찾기

// [★수정 완료] 헤더 바로 밑에 딱 붙었을 때 가려지지 않는 최적의 숫자(125) 적용!
const fixedOffset = 125; 

if (detailTabs.length > 0) {

    // 1. 탭 클릭 시 부드럽게 + 제목 안 가려지게 이동
    tabLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); 
            
            const targetId = this.getAttribute('href'); 
            if(targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                
                if(targetSection) {
                    // 목표 구역의 화면 맨 위쪽 기준 위치를 구합니다.
                    const sectionTop = targetSection.getBoundingClientRect().top + window.pageYOffset;
                    
                    // 목표 위치에서 헤더/탭 두께(fixedOffset)만큼 미리 브레이크를 밟아서 스크롤!
                    window.scrollTo({
                        top: sectionTop - fixedOffset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 2. 마우스로 스크롤할 때 현재 보고 있는 영역에 맞춰 탭 메뉴 검은 선(active) 자동 이동!
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        // 스크롤 할 때마다 어떤 섹션을 보고 있는지 계산
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
            
            // 현재 화면 스크롤 위치가 섹션의 시작점(여유분 포함)을 지났다면
            if (window.pageYOffset >= sectionTop - fixedOffset - 50) { 
                currentSectionId = section.getAttribute('id'); // 해당 섹션의 ID(예: event, info) 기억
            }
        });

        // 기억한 ID와 일치하는 탭에만 검은 선(active) 표시, 나머지는 지움
        if (currentSectionId) {
            detailTabs.forEach(li => {
                li.classList.remove('active');
                const link = li.querySelector('a');
                if (link && link.getAttribute('href') === `#${currentSectionId}`) {
                    li.classList.add('active');
                }
            });
        }
    });
}

/* ========================================================================= */
/* --- 상세 페이지: 사이드바 '기분 좋은 발견' 마우스 드래그 스크롤 --- */
/* ========================================================================= */

const discoverySlider = document.getElementById('discovery-slider');
let isDown = false;
let startX;
let scrollLeft;

if (discoverySlider) {
    // 1. 마우스 누를 때
    discoverySlider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - discoverySlider.offsetLeft;
        scrollLeft = discoverySlider.scrollLeft;
    });

    // 2. 마우스가 영역을 벗어날 때
    discoverySlider.addEventListener('mouseleave', () => {
        isDown = false;
    });

    // 3. 마우스 버튼을 뗄 때
    discoverySlider.addEventListener('mouseup', () => {
        isDown = false;
    });

    // 4. 마우스를 꾹 누른 채로 움직일 때 (드래그)
    discoverySlider.addEventListener('mousemove', (e) => {
        if (!isDown) return; // 누르지 않았다면 무시
        e.preventDefault();
        const x = e.pageX - discoverySlider.offsetLeft;
        const walk = (x - startX) * 1.5; // 스크롤 속도 (1.5배로 부드럽게)
        discoverySlider.scrollLeft = scrollLeft - walk;
    });
}

/* ========================================================================= */
/* --- 상세 페이지: 상품정보 '펼쳐보기' 버튼 기능 --- */
/* ========================================================================= */

const btnDetailMore = document.querySelector('.btn-detail-more');
const detailImgWrap = document.querySelector('.detail-img-wrap');

if (btnDetailMore && detailImgWrap) {
    btnDetailMore.addEventListener('click', function() {
        // 1. 이미지 박스의 높이 제한을 풀어줍니다.
        detailImgWrap.classList.add('expanded');
        
        // 2. 역할을 다한 버튼은 화면에서 숨깁니다.
        this.style.display = 'none'; 
    });
}