/* Banking & Financial Advisor: services, languages and scroll effects (uses fx-kit.js). */
const { FX, $, $$ } = MZFX;
const WA = '601137500551', FORM = 'https://forms.gle/EAPuwpdDErAWe2VP7';
const L3 = (en, ms, zh) => ({ en, ms, zh });
const S = [ // g: 0 loans, 1 accounts, 2 investment
  { g: 0, img: 'mortgage', n: L3('Mortgage loan', 'Pinjaman perumahan', '房屋贷款'), st: L3('Up to 35 years tenure', 'Tempoh sehingga 35 tahun', '最长 35 年贷款期'),
    d: L3('Residential or commercial property financing, with fixed or floating rates.', 'Pembiayaan hartanah kediaman atau komersial, kadar tetap atau terapung.', '住宅或商业产业融资，固定或浮动利率。'),
    p: [L3('Residential & commercial', 'Kediaman & komersial', '住宅与商业'), L3('Fixed or floating rate', 'Kadar tetap atau terapung', '固定或浮动利率')] },
  { g: 0, img: 'sme-loan', n: L3('SME loan', 'Pinjaman PKS', '中小企业贷款'),
    d: L3('Funding for working capital, business expansion or new equipment.', 'Pembiayaan modal kerja, pengembangan perniagaan atau peralatan baharu.', '用于营运资金、业务扩展或添置设备。'),
    p: [L3('Working capital', 'Modal kerja', '营运资金'), L3('Lump sum or revolving', 'Sekaligus atau pusingan', '一次性或循环信贷')] },
  { g: 0, img: 'refinancing', n: L3('Refinancing', 'Pembiayaan semula', '再融资'),
    d: L3('Replace your existing loan for better terms, or cash out from your property equity.', 'Tukar pinjaman sedia ada untuk terma lebih baik, atau keluarkan ekuiti hartanah anda.', '以更好条件替换现有贷款，或套现产业价值。'),
    p: [L3('Better loan terms', 'Terma lebih baik', '更好的贷款条件'), L3('Cash out equity', 'Keluarkan ekuiti', '套现产业价值')] },
  { g: 0, img: 'hire-purchase', n: L3('Hire purchase', 'Sewa beli', '分期付款'),
    d: L3('Financing for vehicles, machinery or heavy equipment.', 'Pembiayaan kenderaan, jentera atau peralatan berat.', '车辆、机械或重型设备融资。'),
    p: [L3('Vehicles & machinery', 'Kenderaan & jentera', '车辆与机械'), L3('Fixed monthly payments', 'Bayaran bulanan tetap', '固定月供')] },
  { g: 1, img: 'savings', n: L3('Savings account', 'Akaun simpanan', '储蓄户口'),
    d: L3('A basic deposit account that keeps your money safe while earning modest interest.', 'Akaun simpanan asas yang menyimpan wang dengan selamat sambil mendapat faedah.', '安全存放资金，同时赚取利息的基本户口。'),
    p: [L3('Earns interest', 'Dapat faedah', '赚取利息'), L3('Everyday savings', 'Simpanan harian', '日常储蓄')] },
  { g: 1, img: 'current-account', n: L3('Current account', 'Akaun semasa', '往来户口'),
    d: L3('A transactional account built for frequent payments and business use.', 'Akaun transaksi untuk bayaran kerap dan kegunaan perniagaan.', '适合频繁付款与商业用途的户口。'),
    p: [L3('Chequebook', 'Buku cek', '支票簿'), L3('Overdraft (subject to approval)', 'Overdraf (tertakluk kelulusan)', '透支（须经批准）')] },
  { g: 1, img: 'foreign-currency', n: L3('Foreign currency account', 'Akaun mata wang asing', '外币户口'),
    d: L3('Hold major currencies and send money across borders.', 'Simpan mata wang utama dan hantar wang ke luar negara.', '持有主要外币，跨境汇款。'),
    p: [L3('USD, EUR, GBP', 'USD, EUR, GBP', '美元、欧元、英镑'), L3('Cross-border transfers', 'Pindahan rentas sempadan', '跨境转账')] },
  { g: 1, img: 'fixed-deposit', n: L3('Fixed deposit', 'Simpanan tetap', '定期存款'), st: L3('1 month to 5 years', '1 bulan hingga 5 tahun', '1 个月至 5 年'),
    d: L3('Lock in your interest for a fixed term.', 'Kunci kadar faedah untuk tempoh tetap.', '锁定固定期限的利息。'),
    p: [L3('Locked-in interest', 'Faedah dikunci', '锁定利息'), L3('Flexible terms', 'Tempoh fleksibel', '灵活期限')] },
  { g: 2, img: 'gold', n: L3('Gold investment account', 'Akaun pelaburan emas', '黄金投资户口'),
    d: L3('Buy, sell and hold gold digitally at daily prices.', 'Beli, jual dan simpan emas secara digital pada harga harian.', '以每日金价数码买卖及持有黄金。'),
    p: [L3('Daily gold price', 'Harga emas harian', '每日金价'), L3('Convert to physical gold', 'Tukar ke emas fizikal', '可换实体黄金')] },
  { g: 2, img: 'unit-trust', n: L3('Unit trust', 'Unit amanah', '单位信托'),
    d: L3('Pooled funds managed by professionals.', 'Dana terkumpul yang diurus oleh profesional.', '由专业人士管理的集合基金。'),
    p: [L3('Professionally managed', 'Diurus profesional', '专业管理'), L3('Buy or sell any business day', 'Beli atau jual setiap hari bekerja', '任何工作日可买卖')] },
  { g: 2, img: 'prs', n: L3('PRS', 'PRS', '私人退休计划 PRS'),
    d: L3('Private Retirement Scheme: voluntary savings for your retirement.', 'Skim Persaraan Swasta: simpanan sukarela untuk persaraan anda.', '私人退休计划：为退休自愿储蓄。'),
    p: [L3('Conservative to growth funds', 'Dana konservatif hingga pertumbuhan', '保守至成长型基金'), L3('Tax incentives', 'Insentif cukai', '税务优惠')] },
  { g: 2, img: 'bancassurance', n: L3('Bancassurance', 'Bankasurans', '银行保险'),
    d: L3('Insurance through the bank, with premiums deducted automatically.', 'Insurans melalui bank, premium ditolak secara automatik.', '通过银行投保，保费自动扣除。'),
    p: [L3('Life and medical', 'Hayat dan perubatan', '人寿与医疗'), L3('Auto premium deduction', 'Potongan premium automatik', '保费自动扣除')] },
  { g: 2, img: 'credit-card', n: L3('Credit card', 'Kad kredit', '信用卡'), st: L3('Up to 50 days interest-free', 'Sehingga 50 hari tanpa faedah', '最长 50 天免息'),
    d: L3('Spend smarter with rewards and lifestyle privileges.', 'Berbelanja dengan bijak dengan ganjaran dan keistimewaan gaya hidup.', '享有积分奖励与生活优惠，聪明消费。'),
    p: [L3('Rewards points', 'Mata ganjaran', '积分奖励'), L3('Dining & travel perks', 'Keistimewaan makan & perjalanan', '餐饮与旅游优惠')] },
];
const T = {
  ask: L3('Ask about this', 'Tanya tentang ini', '咨询这项服务'),
  hello: L3("Hi, I'd like a free financial consultation.", 'Hi, saya mahu konsultasi kewangan percuma.', '你好，我想免费咨询理财服务。'),
  about: L3("Hi, I'd like to ask about ", 'Hi, saya nak tanya tentang ', '你好，我想咨询'),
};
const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const I = MZFX.i18n({ key: 'bankLang', onRender: lang => {
  const t = o => I.t(o);
  $('#strack').innerHTML = S.map((s, i) => `<article class="card" data-g="${s.g}"><div class="im"><span class="no">${String(i + 1).padStart(2, '0')}</span><img src="assets/services/${s.img}.webp" alt="" width="800" height="500"></div>
    <div class="bd">${s.st ? `<div class="st">${esc(t(s.st))}</div>` : ''}<h3>${esc(t(s.n))}</h3><p>${esc(t(s.d))}</p><ul>${s.p.map(x => `<li>${esc(t(x))}</li>`).join('')}</ul>
    <a class="go" href="${wa(t(T.about) + t(s.n))}" target="_blank" rel="noopener">${esc(t(T.ask))}</a></div></article>`).join('');
  $$('.wa-link').forEach(a => a.href = wa(t(T.hello)));
}, onChange: () => initFX() });

let ctx = null, coins2 = null;
function initFX() {
  if (ctx) ctx.revert();
  if (!FX) return;
  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();
    // load: kinetic headline, advisor rises, chips pop
    MZFX.kinetic('#heroH', { stagger: I.lang === 'zh' ? .05 : .07, delay: .15 });
    gsap.from('.hero .lead, .hero .ctas', { y: 24, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out', delay: .6 });
    gsap.from('#adv', { y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', delay: .3 });
    gsap.from('#blobPath', { scale: 0, transformOrigin: '50% 50%', duration: 1.2, ease: 'back.out(1.4)', delay: .1 });
    gsap.from('.chip, #yrs', { scale: 0, opacity: 0, duration: .7, stagger: .1, ease: 'back.out(2)', delay: .9 });

    // hero pinned: chips drift (parallax), copy lifts, zoom into the advisor, a gold vault ring opens onto "20 years"
    const tl = gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: '+=150%', scrub: .8, pin: true } });
    $$('.chip').forEach(c => tl.to(c, { y: -innerHeight * .4 * +c.dataset.speed, x: 80 * +c.dataset.speed, opacity: 0, ease: 'none', duration: .5 }, 0));
    tl.to('.hero-copy', { y: -120, opacity: 0, ease: 'power1.in', duration: .32 }, 0)
      .to('#yrs', { scale: 0, rotate: 90, duration: .2 }, .05)
      .to('#visual', { scale: 2.6, xPercent: innerWidth > 980 ? -20 : 0, ease: 'power2.in', duration: .6 }, .05)
      .fromTo('#vault', { clipPath: 'circle(0% at 70% 55%)' }, { clipPath: 'circle(150% at 70% 55%)', ease: 'power2.inOut', duration: .45 }, .5)
      .fromTo('#ring', { width: 10, height: 10 }, { width: innerWidth * 1.4, height: innerWidth * 1.4, ease: 'power2.inOut', duration: .45 }, .5)
      .from('#vaultH .wi', { yPercent: 120, stagger: .03, duration: .25, ease: 'power3.out' }, .75)
      .from('#vault p', { opacity: 0, y: 16, duration: .15 }, .88);

    // about: the growth line draws with scroll, years count up
    const g = { v: 0 };
    gsap.to(g, { v: 1, ease: 'none', scrollTrigger: { trigger: '#growth', start: 'top 85%', end: 'bottom 45%', scrub: .5 }, onUpdate: () => {
      $('#gLine').setAttribute('stroke-dashoffset', (100 - 100 * g.v).toFixed(2));
      const L = $('#gLine'), p = L.getPointAtLength(L.getTotalLength() * g.v); $('#gDot').setAttribute('cx', p.x); $('#gDot').setAttribute('cy', p.y);
      $('#yrNum').textContent = Math.round(20 * g.v);
    } });
    MZFX.reveals();

    // services: sideways track, cards pop in, group chips follow along, progress bar
    const track = $('#strack'), hs = MZFX.horizontal('#swrap', track);
    gsap.to('#sbar', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#swrap', start: () => 'top ' + MZFX.hb() + 'px', end: () => '+=' + Math.max(0, track.scrollWidth - innerWidth), scrub: true, invalidateOnRefresh: true } });
    $$('.card').forEach(c => {
      gsap.from(c, { scale: .8, opacity: 0, rotate: -3, duration: .7, ease: 'back.out(1.6)', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left 95%', toggleActions: 'play none none reverse' } });
      gsap.fromTo(c.querySelector('.im img'), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hs, start: 'left right', end: 'right left', scrub: true } });
      ScrollTrigger.create({ trigger: c, containerAnimation: hs, start: 'left 55%', end: 'right 55%', onToggle: self => { if (self.isActive) $$('#groups span').forEach(s => s.classList.toggle('on', s.dataset.g === c.dataset.g)); } });
    });

    // why: pop in
    gsap.from('#whyGrid > div', { scale: .7, opacity: 0, stagger: .08, duration: .7, ease: 'back.out(1.8)', scrollTrigger: { trigger: '#whyGrid', start: 'top 85%' } });

    // how it works: pinned; the gold line fills and each step lights up in turn
    const steps = $$('.hs');
    mm.add('(min-width: 981px)', () => {
      gsap.timeline({ scrollTrigger: { trigger: '#how', start: () => 'top ' + MZFX.hb() + 'px', end: '+=110%', scrub: .5, pin: true, anticipatePin: 1,
        onUpdate: self => { const k = Math.min(3, Math.floor(self.progress * 4)); steps.forEach((s, i) => s.classList.toggle('on', i === k)); } } })
        .to('#howFill', { scaleY: 1, ease: 'none' });
    });
    mm.add('(max-width: 980px)', () => {
      gsap.to('#howFill', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#howLine', start: 'top 70%', end: 'bottom 60%', scrub: true } });
      steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 65%', end: 'bottom 65%', onToggle: self => self.isActive && steps.forEach((x, j) => x.classList.toggle('on', j === i)) }));
    });

    // liquid edge into the contact, kinetic heading and a shower of coins
    MZFX.liquid($('#wavePath'), '#wave', { h: 100, waves: 2.5, amp: 34 });
    MZFX.kinetic('#contactH', { trigger: '#contact', start: 'top 70%', stagger: I.lang === 'zh' ? .04 : .07 });
    ScrollTrigger.create({ trigger: '#contact', start: 'top 60%', once: true, onEnter: () => coins2 && coins2.burst(70) });
  });
  ScrollTrigger.refresh();
}

I.render();
if (!FX) { $('#hdr').classList.add('solid'); $('#wavePath').setAttribute('d', MZFX.wavePath(1, 100)); }
MZFX.blob($('#blobPath'), { r: 84, amp: 8 });
MZFX.particles($('#coins'), { shape: 'coin', colors: ['#c8a24a', '#e6c97a', '#b38d36'], count: innerWidth < 640 ? 18 : 34, dir: 'up', size: [5, 10], speed: .8, alpha: .9 });
coins2 = MZFX.particles($('#coins2'), { shape: 'coin', colors: ['#c8a24a', '#e6c97a'], count: 0, size: [5, 9], burstFrom: [.25, 1] });
$('#yr').textContent = new Date().getFullYear();
addEventListener('scroll', () => $('#hdr').classList.toggle('solid', !FX || scrollY > 40), { passive: true });
initFX();
addEventListener('load', () => FX && ScrollTrigger.refresh());
