import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import React from "react";

export default function CorporateGiftCardsPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div style={{ 
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif", 
      color: "#000", 
      backgroundColor: "#fff", 
      margin: 0, 
      padding: 0,
      WebkitFontSmoothing: "antialiased" 
    }}>
      
      <Navbar />


      <section style={{ 
        position: "relative",
        height: "640px",
        backgroundColor: "#000",
        backgroundImage: "url('https://static.street-beat.ru/upload/vue-b2b-egc-page/b2b-gift-cards-desktop.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        overflow: "hidden"
      }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", width: "100%", padding: "0 40px", zIndex: 2 }}>
          <div style={{ maxWidth: 600 }}>
            <span style={{ 
              display: "inline-block", 
              backgroundColor: "#FF0000", 
              color: "#fff", 
              padding: "4px 12px", 
              fontSize: 12, 
              fontWeight: 800, 
              textTransform: "uppercase", 
              marginBottom: 20,
              letterSpacing: "0.1em"
            }}>
              B2B Программа
            </span>
            <h1 style={{ 
              fontSize: 64, 
              fontWeight: 900, 
              color: "#fff", 
              lineHeight: 1.1, 
              margin: "0 0 24px", 
              textTransform: "uppercase" 
            }}>
              Подарки для <br />бизнеса и команд
            </h1>
            <p style={{ fontSize: 18, color: "rgba(255,255,255,0.8)", marginBottom: 40, lineHeight: 1.5 }}>
              Электронные подарочные карты Street Beat — универсальное решение для мотивации сотрудников и поздравления партнеров.
            </p>
            <button style={{ 
              backgroundColor: "#fff", 
              color: "#000", 
              border: "none", 
              padding: "20px 48px", 
              fontSize: 16, 
              fontWeight: 800, 
              cursor: "pointer",
              textTransform: "uppercase",
              transition: "0.3s"
            }}>
              Оставить заявку
            </button>
          </div>
        </div>
      
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 60%)" }} />
      </section>

      
      <section style={{ padding: "100px 0" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ marginBottom: 60 }}>
            <h2 style={{ fontSize: 48, fontWeight: 900, textTransform: "uppercase", margin: "0 0 16px" }}>Номиналы</h2>
            <div style={{ width: 80, height: 6, backgroundColor: "#FF0000" }} />
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {[1000, 2000, 3000, 5000, 10000, 15000, 20000, 30000].map(val => (
              <div key={val} style={{ 
                border: "1px solid #e0e0e0", 
                padding: "40px 20px", 
                textAlign: "center",
                transition: "0.3s",
                cursor: "default"
              }}>
                <div style={{ fontSize: 32, fontWeight: 900, marginBottom: 8 }}>{val.toLocaleString()} ₽</div>
                <div style={{ fontSize: 12, color: "#888", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.1em" }}>Номинал карты</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section style={{ backgroundColor: "#F9F9F9", padding: "100px 0" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px" }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, textTransform: "uppercase", textAlign: "center", marginBottom: 80 }}>Почему Street Beat?</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
            {[
              { t: "Мгновенно", d: "Доставка на e-mail за считанные минуты после оплаты." },
              { t: "Гибко", d: "Возможность выбора индивидуальных номиналов для ваших целей." },
              { t: "Удобно", d: "Принимаются во всех магазинах сети и в интернет-магазине." },
              { t: "Официально", d: "Полный пакет закрывающих документов для бухгалтерии." },
              { t: "Масштабно", d: "Специальные условия при заказе большого тиража." },
              { t: "Эстетично", d: "Премиальный дизайн и возможность брендирования." }
            ].map((adv, idx) => (
              <div key={idx} style={{ padding: "20px" }}>
                <h3 style={{ fontSize: 20, fontWeight: 900, textTransform: "uppercase", marginBottom: 16, color: "#FF0000" }}>{adv.t}</h3>
                <p style={{ fontSize: 16, lineHeight: 1.6, color: "#444" }}>{adv.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

  
      <section style={{ padding: "100px 0" }}>
        <div style={{ maxWidth: 1440, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ display: "flex", gap: 40 }}>
            {[
              { n: "01", t: "Заявка", d: "Заполните форму на сайте или свяжитесь с нами по почте." },
              { n: "02", t: "Договор", d: "Согласовываем детали и выставляем счет на оплату." },
              { n: "03", t: "Оплата", d: "Оплата по безналичному расчету или корпоративной картой." },
              { n: "04", t: "Получение", d: "Карты отправляются на почту сразу после подтверждения." }
            ].map((step, idx) => (
              <div key={idx} style={{ flex: 1 }}>
                <div style={{ fontSize: 48, fontWeight: 900, color: "#f0f0f0", marginBottom: -25, marginLeft: -10 }}>{step.n}</div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <h4 style={{ fontSize: 18, fontWeight: 900, textTransform: "uppercase", marginBottom: 12 }}>{step.t}</h4>
                  <p style={{ fontSize: 14, lineHeight: 1.5, color: "#666" }}>{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

 
      <section style={{ backgroundColor: "#000", color: "#fff", padding: "100px 0" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 40px", textAlign: "center" }}>
          <h2 style={{ fontSize: 48, fontWeight: 900, textTransform: "uppercase", marginBottom: 20 }}>Связаться с нами</h2>
          <p style={{ fontSize: 18, color: "#888", marginBottom: 60 }}>Оставьте ваши контакты, и наш менеджер перезвонит в течение часа</p>
          
          <form style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, textAlign: "left" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", color: "#FF0000" }}>Ваше имя</label>
              <input type="text" placeholder="Иван Иванов" style={{ padding: "16px", backgroundColor: "#111", border: "1px solid #333", color: "#fff", outline: "none" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", color: "#FF0000" }}>Компания</label>
              <input type="text" placeholder="ООО Стиль" style={{ padding: "16px", backgroundColor: "#111", border: "1px solid #333", color: "#fff", outline: "none" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", color: "#FF0000" }}>Телефон</label>
              <input type="tel" placeholder="+7 (999) 000-00-00" style={{ padding: "16px", backgroundColor: "#111", border: "1px solid #333", color: "#fff", outline: "none" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", color: "#FF0000" }}>E-mail</label>
              <input type="email" placeholder="work@company.ru" style={{ padding: "16px", backgroundColor: "#111", border: "1px solid #333", color: "#fff", outline: "none" }} />
            </div>
            <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, textTransform: "uppercase", color: "#FF0000" }}>Сообщение (необязательно)</label>
              <textarea placeholder="Количество карт, номиналы..." style={{ padding: "16px", backgroundColor: "#111", border: "1px solid #333", color: "#fff", height: 100, outline: "none", resize: "none" }} />
            </div>
            <button style={{ 
              gridColumn: "span 2", 
              backgroundColor: "#FF0000", 
              color: "#fff", 
              border: "none", 
              padding: "24px", 
              fontSize: 16, 
              fontWeight: 900, 
              textTransform: "uppercase", 
              cursor: "pointer",
              marginTop: 20
            }}>
              Отправить заявку
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}