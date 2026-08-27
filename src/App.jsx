'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3, MapPin, Menu, Phone, X } from 'lucide-react'

const menuItems = [
  { number: '01', name: '炭火乳鸽', note: '陈皮 · 发酵豆豉 · 鸽汁', price: '168', tone: 'clay' },
  { number: '02', name: '野菌石斑', note: '云南牛肝菌 · 花椒芽 · 清汤', price: '228', tone: 'cream' },
  { number: '03', name: '茶香和牛', note: '凤凰单丛 · 青梅 · 山葵', price: '268', tone: 'olive' },
]

const experiences = [
  { label: '午间品鉴', detail: '6 道 · ¥498 / 位', time: '周二至周日 11:30–14:30' },
  { label: '晚间序章', detail: '9 道 · ¥898 / 位', time: '周二至周日 17:30–22:30' },
  { label: '主厨餐桌', detail: '12 道 · ¥1,288 / 位', time: '每晚限 8 席，需提前预订' },
]

function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [menuIndex, setMenuIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = bookingOpen || navOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [bookingOpen, navOpen])

  const submitBooking = (event) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="MÛRE 木禾首页">
          <span>MÛRE</span><small>木禾</small>
        </a>
        <nav className="desktop-nav" aria-label="主导航">
          <a href="#philosophy">理念</a><a href="#menu">菜单</a><a href="#chef">主厨</a><a href="#visit">到店</a>
        </nav>
        <button className="reserve-pill" onClick={() => setBookingOpen(true)}>预订席位 <ArrowUpRight size={16} /></button>
        <button className="menu-button" aria-label="打开菜单" onClick={() => setNavOpen(true)}><Menu /></button>
      </header>

      {navOpen && <div className="mobile-nav">
        <button aria-label="关闭菜单" onClick={() => setNavOpen(false)}><X /></button>
        <div className="mobile-brand">MÛRE <small>木禾</small></div>
        {['理念', '菜单', '主厨', '到店'].map((label, i) => <a key={label} href={['#philosophy', '#menu', '#chef', '#visit'][i]} onClick={() => setNavOpen(false)}>{label}<span>0{i + 1}</span></a>)}
        <button className="mobile-reserve" onClick={() => { setNavOpen(false); setBookingOpen(true) }}>预订席位</button>
      </div>}

      <section className="hero" id="top">
        <img src="/restaurant-hero.png" alt="木禾餐厅内暖光下的精致餐桌" />
        <div className="hero-wash" />
        <div className="hero-content reveal is-visible">
          <p className="eyebrow"><span /> CONTEMPORARY CHINESE CUISINE</p>
          <h1>一席山海<br /><em>四季</em>入味</h1>
          <p className="hero-copy">以本地风物为本，以当代技法为笔，<br />重述我们记忆里熟悉的中国味道。</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => setBookingOpen(true)}>即刻订位 <ArrowUpRight size={18} /></button>
            <a href="#menu" className="text-link">探索时令菜单 <span>→</span></a>
          </div>
        </div>
        <div className="hero-meta">
          <span>深圳 · 华侨城创意园</span><span>二〇二六 · 夏季菜单</span>
        </div>
        <a className="scroll-cue" href="#philosophy" aria-label="向下浏览"><ArrowDown size={18} /></a>
      </section>

      <section className="intro section-shell" id="philosophy">
        <div className="intro-index reveal">01 / 理念</div>
        <div className="intro-copy reveal">
          <p className="kicker">味，自有来处</p>
          <h2>循四时，<br />取风物，<br />见<em>本味。</em></h2>
        </div>
        <div className="intro-detail reveal">
          <p>木禾相信，真正动人的味道不在繁复，而在对食材的理解。我们与本地农人、渔夫长期合作，寻找每一季最好的物产。</p>
          <p>从山野到海岸，从田间到餐桌——每一道料理，都保留来处的气息，也呈现当下的表达。</p>
          <a href="#chef" className="round-link" aria-label="了解木禾故事"><ArrowUpRight /></a>
        </div>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-heading section-shell reveal">
          <div><p className="kicker light">当季 · 精选</p><h2>夏味初成</h2></div>
          <p>盛夏之鲜，藏在山海之间。<br />本季菜单以「清、鲜、酿」为脉络。</p>
        </div>
        <div className="dish-stage section-shell reveal">
          <div className={`dish-art ${menuItems[menuIndex].tone}`}>
            <span className="art-ring" /><span className="plate" /><span className="ingredient one" /><span className="ingredient two" /><span className="ingredient three" />
            <div className="dish-number">{menuItems[menuIndex].number}</div>
          </div>
          <div className="dish-info">
            <p>CHEF'S SELECTION</p>
            <h3>{menuItems[menuIndex].name}</h3>
            <span>{menuItems[menuIndex].note}</span>
            <strong>¥ {menuItems[menuIndex].price}</strong>
            <div className="dish-controls">
              <button aria-label="上一道菜" onClick={() => setMenuIndex((menuIndex + menuItems.length - 1) % menuItems.length)}><ChevronLeft /></button>
              <i>{menuIndex + 1} / {menuItems.length}</i>
              <button aria-label="下一道菜" onClick={() => setMenuIndex((menuIndex + 1) % menuItems.length)}><ChevronRight /></button>
            </div>
          </div>
        </div>
        <div className="menu-list section-shell reveal">
          {menuItems.map((item, index) => <button key={item.name} className={index === menuIndex ? 'active' : ''} onClick={() => setMenuIndex(index)}>
            <span>{item.number}</span><strong>{item.name}</strong><small>{item.note}</small><b>¥{item.price}</b>
          </button>)}
        </div>
      </section>

      <section className="chef section-shell" id="chef">
        <div className="chef-visual reveal">
          <div className="chef-frame"><span className="chef-silhouette" /><span className="chef-sign">林川</span></div>
          <div className="floating-note">江南出生<br />岭南生活<br /><em>味觉没有边界</em></div>
        </div>
        <div className="chef-copy reveal">
          <p className="kicker">主厨 · 林川</p>
          <h2>烹饪，是与<br />土地的<em>对话。</em></h2>
          <blockquote>“我不想创造陌生的味道。我更愿意找回一种记忆，再让它在今天重新发生。”</blockquote>
          <p>林川曾旅居东京、哥本哈根十余年，回到南方后创立木禾。他把对发酵、火候与鲜味的理解，融入岭南丰沛的山海物产。</p>
        </div>
      </section>

      <section className="experience section-shell" id="visit">
        <div className="experience-heading reveal"><p className="kicker">席间体验</p><h2>为一顿饭，<br />留一段<em>时间。</em></h2></div>
        <div className="experience-list reveal">
          {experiences.map((item, i) => <article key={item.label}>
            <span>0{i + 1}</span><div><h3>{item.label}</h3><p>{item.detail}</p></div><small>{item.time}</small><button aria-label={`预订${item.label}`} onClick={() => setBookingOpen(true)}><ArrowUpRight /></button>
          </article>)}
        </div>
      </section>

      <section className="booking-banner">
        <div className="booking-orbit"><span>M</span></div>
        <div className="reveal"><p>RESERVATION</p><h2>今夜，来木禾<br />吃一餐<em>好饭。</em></h2><button className="primary-button cream" onClick={() => setBookingOpen(true)}>预订您的席位 <ArrowUpRight size={18} /></button></div>
      </section>

      <footer>
        <div className="footer-top">
          <div className="footer-brand"><span>MÛRE</span><small>木禾 · 当代东方料理</small></div>
          <div><h4>地址</h4><p>深圳市南山区<br />华侨城创意文化园 B3-101</p><a href="https://maps.google.com" target="_blank" rel="noreferrer">查看地图 ↗</a></div>
          <div><h4>营业时间</h4><p>周二至周日<br />11:30–14:30 · 17:30–22:30</p><small>周一店休</small></div>
          <div><h4>联系</h4><p>+86 755 8666 2026<br />hello@mure.restaurant</p><div className="socials"><a href="#">小红书</a><a href="#">公众号</a></div></div>
        </div>
        <div className="footer-bottom"><span>© 2026 MÛRE RESTAURANT</span><span>深味 · 木心 · 禾意</span></div>
      </footer>

      {bookingOpen && <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="booking-title" onMouseDown={(e) => e.target === e.currentTarget && setBookingOpen(false)}>
        <div className="booking-modal">
          <button className="modal-close" aria-label="关闭预订" onClick={() => setBookingOpen(false)}><X /></button>
          {!sent ? <>
            <p className="kicker">RESERVATION</p><h2 id="booking-title">为您留席</h2><p className="modal-note">提交后，餐厅将在 2 小时内致电确认。</p>
            <form onSubmit={submitBooking}>
              <label>姓名<input required placeholder="您的称呼" /></label>
              <label>联系电话<input required type="tel" placeholder="手机号码" /></label>
              <div className="form-row"><label>日期<input required type="date" /></label><label>人数<select defaultValue="2"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option><option>6+</option></select></label></div>
              <label>用餐时段<select><option>午间品鉴 · 11:30</option><option>晚间序章 · 18:00</option><option>晚间序章 · 19:30</option><option>主厨餐桌 · 20:00</option></select></label>
              <button className="primary-button" type="submit">提交预订 <ArrowUpRight size={18} /></button>
            </form>
          </> : <div className="success"><span><Check /></span><h2>预订已收到</h2><p>感谢您的期待。我们会尽快与您确认席位。</p><button onClick={() => { setBookingOpen(false); setSent(false) }}>返回首页</button></div>}
        </div>
      </div>}
    </main>
  )
}

export default App
