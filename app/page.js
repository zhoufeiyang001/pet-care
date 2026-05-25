import BookingForm from "./BookingForm";

const services = [
  {
    image: "/assets/dog-basic-wash.png",
    alt: "狗狗在洗护池中进行基础洗护",
    title: "狗狗基础洗护",
    copy: "沐浴、吹干、梳毛、耳眼清洁、脚底毛清理与指甲修剪。",
    note: "适合日常清洁",
    price: "¥98 起"
  },
  {
    image: "/assets/dog-styling.png",
    alt: "狗狗在美容台上进行造型修剪",
    title: "狗狗造型",
    copy: "按品种与毛量设计轮廓，包含全身修剪、面部精修与蓬松定型。",
    note: "适合换季造型",
    price: "¥198 起"
  },
  {
    image: "/assets/cat-basic-wash.png",
    alt: "猫咪在独立洗护间进行低刺激洗护",
    title: "猫咪洗护",
    copy: "低刺激独立洗护间，包含去浮毛、梳结、耳眼护理与柔风吹干。",
    note: "适合敏感猫咪",
    price: "¥168 起"
  },
  {
    image: "/assets/cat-styling.png",
    alt: "猫咪在美容台上进行毛发造型修剪",
    title: "猫咪造型",
    copy: "在安静分区内修整脚毛、胸毛与轮廓线，减少拉扯并保留自然蓬松。",
    note: "适合长毛打理",
    price: "¥228 起"
  }
];

const steps = [
  {
    title: "到店评估",
    copy: "确认皮肤状态、毛结、情绪和近期健康情况。"
  },
  {
    title: "专属洗护",
    copy: "按体型、毛质与敏感程度选择洗护产品。"
  },
  {
    title: "柔风吹干",
    copy: "分区吹干并同步梳理，减少拉扯和焦躁。"
  },
  {
    title: "护理复核",
    copy: "检查耳道、趾甲、脚垫与毛发蓬松度。"
  }
];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="泡泡爪 Paw Spa 首页">
          <span className="brand-mark">爪</span>
          <span>泡泡爪 Paw Spa</span>
        </a>
        <nav className="nav" aria-label="主导航">
          <a href="#services">服务</a>
          <a href="#process">流程</a>
          <a href="#reviews">口碑</a>
          <a href="#booking">预约</a>
        </nav>
        <a className="header-call" href="tel:4008006620">
          400-800-6620
        </a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div>
            <p className="eyebrow">宠物洗澡 · 精修造型 · 皮毛护理</p>
            <h1 id="hero-title">让每一次洗护，都像回家一样安心。</h1>
            <p className="hero-copy">
              为猫咪和狗狗提供低刺激洗护、品种造型、耳眼清洁、指甲修剪与皮毛调理。透明可视流程，预约到店无需久等。
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#booking">
                立即预约
              </a>
              <a className="btn btn-secondary" href="#services">
                查看套餐
              </a>
            </div>
            <div className="hero-stats" aria-label="门店服务数据">
              <div className="stat">
                <strong>15k+</strong>
                <span>累计服务宠物</span>
              </div>
              <div className="stat">
                <strong>45min</strong>
                <span>小型犬快洗</span>
              </div>
              <div className="stat">
                <strong>4.9</strong>
                <span>用户评分</span>
              </div>
            </div>
          </div>

          <BookingForm />
        </section>

        <section className="section" id="services">
          <div className="section-head">
            <h2>按宠物与服务类型选择合适护理</h2>
            <p>
              洗护侧重清洁、梳理与低刺激吹干；造型侧重轮廓修剪、面部精修与毛发定型，猫狗分区服务更安心。
            </p>
          </div>
          <div className="cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <img src={service.image} alt={service.alt} />
                <div className="card-body">
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <div className="price">
                    <small>{service.note}</small>
                    <span>{service.price}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section alt" id="process">
          <div className="section-head">
            <h2>干净、透明、少等待</h2>
            <p>每位护理师每天限量接待，保证检查、清洁、吹干和复核都有足够时间。</p>
          </div>
          <div className="process">
            {steps.map((step) => (
              <article className="step" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="reviews">
          <div className="reviews">
            <div className="review-photo" role="img" aria-label="一只柯基和一只布偶猫在宠物洗护店里放松合影" />
            <div>
              <div className="section-head">
                <h2>主人放心，宠物也放松</h2>
              </div>
              <div className="quote-list">
                <blockquote className="quote">
                  <p>“我家狗很怕吹风，这次护理师一直分段安抚，出来以后毛很蓬，情绪也稳定。”</p>
                  <strong>柯基「土豆」家长</strong>
                </blockquote>
                <blockquote className="quote">
                  <p>“长毛猫梳结很仔细，没有强行拉扯。预约制很舒服，基本不用等。”</p>
                  <strong>布偶「雪团」家长</strong>
                </blockquote>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <strong>泡泡爪 Paw Spa</strong> · 上海市静安区萌爪路 88 号
        </div>
        <div>营业时间 10:00-21:00 · 电话 400-800-6620</div>
      </footer>
    </>
  );
}
