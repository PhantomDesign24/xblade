<?php
if (!defined('_GNUBOARD_')) {
    include_once('./_common.php');
}
include_once(G5_THEME_PATH.'/head.php');
?>

<style>
/* 대표소개 페이지 CSS */

/* 페이지 히어로 (슬로건 통합) */
#page-hero {
  padding: 140px 60px 80px;
  background: var(--charcoal);
  position: relative;
  overflow: hidden;
  text-align: center;
}

#page-hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 80%;
  height: 200%;
  background: radial-gradient(ellipse, rgba(255,255,255,0.05) 0%, transparent 70%);
}

#page-hero .hero-content {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

#page-hero .hero-breadcrumb {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 32px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

#page-hero .hero-breadcrumb a {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: color 0.3s ease;
}

#page-hero .hero-breadcrumb a:hover {
  color: white;
}

#page-hero .hero-breadcrumb .separator {
  font-size: 12px;
}

#page-hero .hero-breadcrumb .current {
  color: white;
}

#page-hero .hero-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 40px;
  font-weight: 600;
  color: white;
  margin-bottom: 28px;
  line-height: 1.2;
}

#page-hero .hero-slogan {
  font-family: 'Cormorant Garamond', serif;
  font-size: 28px;
  font-weight: 500;
  color: var(--terra-orange-light);
  margin-bottom: 16px;
  line-height: 1.4;
  position: relative;
  display: inline-block;
}

#page-hero .hero-slogan::before,
#page-hero .hero-slogan::after {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  color: var(--terra-orange-light);
  opacity: 0.5;
  position: absolute;
  line-height: 1;
}

#page-hero .hero-slogan::before {
  content: '"';
  left: -24px;
  top: -5px;
}

#page-hero .hero-slogan::after {
  content: '"';
  right: -24px;
  bottom: 0;
}

#page-hero .hero-slogan-sub {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.7);
  letter-spacing: 3px;
  margin-bottom: 12px;
}

#page-hero .hero-desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.7;
}

/* 대표 소개 섹션 */
#ceo-intro {
  padding: 120px 60px;
  background: var(--cream);
}

#ceo-intro .intro-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 80px;
  align-items: start;
}

#ceo-intro .intro-image-wrap {
  position: relative;
  position: sticky;
  top: 120px;
}

#ceo-intro .intro-image {
  width: 100%;
  aspect-ratio: 3/4;
  background: linear-gradient(135deg, var(--warm-beige) 0%, #E5DDD0 100%);
  border-radius: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

#ceo-intro .intro-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

#ceo-intro .intro-image .image-placeholder {
  text-align: center;
  color: var(--warm-gray);
}

#ceo-intro .intro-image .image-placeholder svg {
  width: 80px;
  height: 80px;
  margin-bottom: 16px;
  opacity: 0.3;
}

#ceo-intro .intro-image .image-placeholder p {
  font-size: 14px;
  opacity: 0.5;
}

#ceo-intro .intro-image-deco {
  position: absolute;
  width: 200px;
  height: 200px;
  background: var(--terra-orange);
  opacity: 0.1;
  border-radius: 50%;
  bottom: -50px;
  right: -50px;
}

#ceo-intro .intro-content .intro-label {
  display: inline-block;
  padding: 8px 20px;
  background: var(--olive-green);
  color: white;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 24px;
}

#ceo-intro .intro-content .intro-name {
  font-size: 42px;
  font-weight: 700;
  color: var(--charcoal);
  margin-bottom: 8px;
}

#ceo-intro .intro-content .intro-position {
  font-size: 16px;
  color: var(--warm-gray);
  margin-bottom: 40px;
}

#ceo-intro .intro-content .intro-greeting {
  font-family: 'Cormorant Garamond', serif;
  font-size: 26px;
  font-weight: 600;
  color: var(--charcoal);
  line-height: 1.5;
  margin-bottom: 32px;
}

#ceo-intro .intro-content .intro-text {
  font-size: 16px;
  color: var(--warm-gray);
  line-height: 2;
  margin-bottom: 24px;
}

#ceo-intro .intro-content .intro-highlight {
  background: white;
  border-left: 4px solid var(--terra-orange);
  padding: 24px 28px;
  margin: 32px 0;
  border-radius: 0 16px 16px 0;
}

#ceo-intro .intro-content .intro-highlight p {
  font-size: 17px;
  color: var(--charcoal);
  line-height: 1.8;
  font-weight: 500;
}

#ceo-intro .intro-content .intro-signature {
  margin-top: 48px;
  padding-top: 32px;
  border-top: 1px solid var(--warm-beige);
  text-align: right;
}

#ceo-intro .intro-content .intro-signature .signature-text {
  font-family: 'Cormorant Garamond', serif;
  font-size: 24px;
  font-style: italic;
  color: var(--charcoal);
}

/* 약력 & 활동 통합 섹션 */
#ceo-profile {
  padding: 100px 60px;
  background: var(--terra-orange);
}

#ceo-profile .profile-container {
  max-width: 1200px;
  margin: 0 auto;
}

#ceo-profile .section-header {
  text-align: center;
  margin-bottom: 50px;
}

#ceo-profile .section-label {
  display: inline-block;
  padding: 8px 20px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 20px;
}

#ceo-profile .section-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 38px;
  font-weight: 600;
  color: white;
}

#ceo-profile .profile-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: 40px;
}

/* 약력 컬럼 */
#ceo-profile .career-column {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 24px;
  padding: 36px;
}

#ceo-profile .column-title {
  font-size: 18px;
  font-weight: 600;
  color: white;
  margin-bottom: 28px;
  padding-bottom: 16px;
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 10px;
}

#ceo-profile .column-title svg {
  width: 22px;
  height: 22px;
  stroke: white;
  opacity: 0.8;
}

#ceo-profile .career-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

#ceo-profile .career-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 15px;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
}

#ceo-profile .career-item::before {
  content: '';
  width: 6px;
  height: 6px;
  background: white;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 8px;
  opacity: 0.6;
}

/* 주요활동 컬럼 */
#ceo-profile .activity-column {
  background: rgba(0, 0, 0, 0.15);
  border-radius: 24px;
  padding: 36px;
}

#ceo-profile .activity-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

#ceo-profile .activity-item {
  display: flex;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  transition: all 0.3s ease;
}

#ceo-profile .activity-item:hover {
  background: rgba(255, 255, 255, 0.15);
}

#ceo-profile .activity-year {
  font-family: 'Cormorant Garamond', serif;
  font-size: 17px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  min-width: 90px;
  flex-shrink: 0;
}

#ceo-profile .activity-content {
  flex: 1;
}

#ceo-profile .activity-title {
  font-size: 14px;
  font-weight: 500;
  color: white;
  line-height: 1.5;
}

#ceo-profile .activity-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  margin-top: 4px;
  line-height: 1.4;
}

/* 반응형 */
@media (max-width: 1024px) {
  #page-hero {
    padding: 120px 30px 60px;
  }

  #page-hero .hero-title {
    font-size: 32px;
  }

  #page-hero .hero-slogan {
    font-size: 24px;
  }

  #page-hero .hero-slogan::before,
  #page-hero .hero-slogan::after {
    font-size: 30px;
  }

  #ceo-intro {
    padding: 80px 30px;
  }

  #ceo-intro .intro-container {
    grid-template-columns: 1fr;
    gap: 50px;
  }

  #ceo-intro .intro-image-wrap {
    position: relative;
    top: 0;
    max-width: 400px;
    margin: 0 auto;
  }

  #ceo-profile {
    padding: 70px 30px;
  }

  #ceo-profile .profile-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
}

@media (max-width: 768px) {
  #page-hero {
    padding: 110px 20px 50px;
  }

  #page-hero .hero-title {
    font-size: 26px;
    margin-bottom: 20px;
  }

  #page-hero .hero-slogan {
    font-size: 20px;
  }

  #page-hero .hero-slogan::before,
  #page-hero .hero-slogan::after {
    font-size: 24px;
    position: static;
    display: inline;
  }

  #page-hero .hero-slogan-sub {
    font-size: 15px;
    letter-spacing: 2px;
  }

  #ceo-intro {
    padding: 60px 20px;
  }

  #ceo-intro .intro-content .intro-name {
    font-size: 32px;
  }

  #ceo-intro .intro-content .intro-greeting {
    font-size: 20px;
  }

  #ceo-profile {
    padding: 60px 20px;
  }

  #ceo-profile .section-title {
    font-size: 30px;
  }

  #ceo-profile .career-column,
  #ceo-profile .activity-column {
    padding: 28px 24px;
  }

  #ceo-profile .activity-item {
    flex-direction: column;
    gap: 6px;
  }

  #ceo-profile .activity-year {
    min-width: auto;
  }
}
</style>

<!-- 페이지 히어로 -->
<section id="page-hero">
  <div class="hero-content">
    <div class="hero-breadcrumb">
      <a href="/">홈</a>
      <span class="separator">›</span>
      <a href="#">아트인태라</a>
      <span class="separator">›</span>
      <span class="current">대표 소개</span>
    </div>
    <h1 class="hero-title">대표 소개</h1>
    <p class="hero-slogan">행복한 아이를 위한 행복한 미술</p>
    <p class="hero-slogan-sub">경험하라. 감상하라. 표현하라.</p>
    <p class="hero-desc">아이의 심리를 이해하고 감성을 표현하며 성장하는 공간, 태라아트.</p>
  </div>
</section>

<!-- 대표 소개 -->
<section id="ceo-intro">
  <div class="intro-container">
    <div class="intro-image-wrap">
      <div class="intro-image">
        <div class="image-placeholder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <p>대표 사진</p>
        </div>
      </div>
      <div class="intro-image-deco"></div>
    </div>
    <div class="intro-content">
      <span class="intro-label">대표의 말</span>
      <h2 class="intro-name">김태은</h2>
      <p class="intro-position">아트인태라 대표 / 미술심리상담사 / 이태라 작가</p>
      
      <p class="intro-greeting">안녕하세요. 아트인태라 김태은 대표입니다.</p>
      
      <p class="intro-text">
        '행복한 아이는 행복한 어른으로 성장한다'라는 말을 아시나요?<br>
        아이들의 해맑은 예쁜 웃음을 볼 때마다, 이 웃음을 평생 간직하며 살았으면 좋겠다는 
        마음이 몽글몽글 피어올랐습니다.
      </p>
      
      <p class="intro-text">
        볼 때마다 자라나는 키, 또박또박 정확해지는 발음과 표현력. 
        아이들의 성장은 신비롭고 뭉클하며, 사랑으로 지도하는 선생님의 마음을 
        따스히 만들어주는 힘이었습니다.
      </p>
      
      <p class="intro-text">
        교육 프로그램을 연구할 때면 '나의 작은 한마디가 아이의 인생에 어떤 영향을 줄까?' 
        하는 책임감으로 아이의 발달을 살펴보았습니다. 
        정서적인 성장을 함께하겠다는 마음으로 오늘도 사랑을 담아 연구합니다.
      </p>
      
      <div class="intro-highlight">
        <p>
          경험이 익숙해서 도전이 당연한 아이,<br>
          감상이 익숙해서 깊이 있는 생각으로 넓게 세상을 보는 아이,<br>
          표현이 자연스러워 스스로의 생각과 감정을 전달할 줄 아는 힘있는 아이가 되기를 바랍니다.
        </p>
      </div>
      
      <p class="intro-text">
        저는 세상에서 제일 재미있는 게 '일하는 것'이었어요. 
        일이 너무 즐거워 주말에도 아이들 수업을 연구하고, 수업 없는 날에도 
        빈 교육원에 나와 시간을 보내는 것이 행복했습니다.
      </p>
      
      <p class="intro-text">
        아이들이 주는 이 행복감을 알기에 많은 선생님들과 그 즐거움을 나누고 싶습니다. 
        우리 아이들의 행복한 미소를 매일 보며, 더 많은 아이들이 아트인태라를 경험했으면 좋겠다는 
        마음이 자연스럽게 생겼습니다.
      </p>
      
      <div class="intro-signature">
        <span class="signature-text">아트인태라 대표 김태은</span>
      </div>
    </div>
  </div>
</section>

<!-- 약력 & 주요활동 -->
<section id="ceo-profile">
  <div class="profile-container">
    <div class="section-header">
      <span class="section-label">Profile & Activities</span>
      <h2 class="section-title">김태은 대표 약력</h2>
    </div>
    <div class="profile-grid">
      <!-- 약력 -->
      <div class="career-column">
        <h3 class="column-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          약력
        </h3>
        <div class="career-list">
          <div class="career-item">태라아트 교습소 창업</div>
          <div class="career-item">아트인태라 프랜차이즈 설립 및 운영</div>
          <div class="career-item">네이버 인물정보 '이태라' 작가 등재</div>
          <div class="career-item">예술가 & 미술심리상담사 자격 보유</div>
          <div class="career-item">예술고등학교 · 예술대학교 서양화 전공</div>
        </div>
      </div>
      <!-- 주요활동 -->
      <div class="activity-column">
        <h3 class="column-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/>
            <line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          주요 활동
        </h3>
        <div class="activity-list">
          <div class="activity-item">
            <div class="activity-year">2024–2025</div>
            <div class="activity-content">
              <div class="activity-title">태라아트 어린이 작가 미술 전시 기획</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2024–2025</div>
            <div class="activity-content">
              <div class="activity-title">초·중학교 〈이태라 작가와의 만남〉 특별 초청 강사</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2024</div>
            <div class="activity-content">
              <div class="activity-title">AZIT – 숨 Summer Vacation 예술 프로젝트 참여</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2021</div>
            <div class="activity-content">
              <div class="activity-title">개인전 수익 '저소득층 아동 기부 참여형' 프로젝트 전시 진행</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2021</div>
            <div class="activity-content">
              <div class="activity-title">이태라 작가 평론 게재</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2019</div>
            <div class="activity-content">
              <div class="activity-title">완주문화재단 레지던시 소속 작가</div>
              <div class="activity-desc">'예술로 시골마을 살리기' 프로젝트 기획 및 운영</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2019</div>
            <div class="activity-content">
              <div class="activity-title">누에아트홀(미술관) 초청 강사</div>
            </div>
          </div>
          <div class="activity-item">
            <div class="activity-year">2015–2024</div>
            <div class="activity-content">
              <div class="activity-title">다수의 초대 개인전 & 단체전 & 언론 인터뷰</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<?php
include_once(G5_THEME_PATH.'/tail.php');
?>