"use client";

import { useAuth } from "@/app/auth/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const profileSections = ["Личные данные", "Адреса", "Безопасность"];

export default function AccountPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Profile");
  const [activeProfileSection, setActiveProfileSection] = useState("Личные данные");

  // Состояние корзины
  const [cart, setCart] = useState([
    { id: 1, name: "Oversize Hoodie Black", price: 5900, size: "L", img: "🧥" },
    { id: 2, name: "Cargo Pants Sand", price: 4200, size: "M", img: "👖" },
  ]);

  // Данные заказов
  const orders = [
    { id: "№44021", date: "12.04.2026", status: "В пути", total: 10100, items: 2 },
    { id: "№43810", date: "28.03.2026", status: "Доставлен", total: 3500, items: 1 },
  ];

  useEffect(() => {
    if (!loading && !user) router.replace("/auth");
  }, [loading, user]);

  if (loading) return <div style={styles.loadingScreen}>Загрузка...</div>;
  if (!user) return null;

  const totalCartPrice = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <div style={styles.root}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <div style={styles.logoMark}>S.STORE</div>
        <nav style={styles.sideNav}>
          <button 
            onClick={() => setActiveTab("Profile")} 
            style={{ ...styles.navItem, ...(activeTab === "Profile" ? styles.navItemActive : {}) }}
          >
            👤 Мой профиль
          </button>
          <button 
            onClick={() => setActiveTab("Cart")} 
            style={{ ...styles.navItem, ...(activeTab === "Cart" ? styles.navItemActive : {}) }}
          >
            🛒 Корзина ({cart.length})
          </button>
          <button 
            onClick={() => setActiveTab("Orders")} 
            style={{ ...styles.navItem, ...(activeTab === "Orders" ? styles.navItemActive : {}) }}
          >
            📦 Мои заказы
          </button>
        </nav>
        
        <div style={styles.sidebarBottom}>
          <button style={styles.logoutLink} onClick={() => logout()}>Выйти</button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={styles.main}>
        
        {/* VIEW: PROFILE */}
        {activeTab === "Profile" && (
          <div style={styles.section}>
            <header style={styles.profileHeader}>
              <div style={styles.avatar}>
                {(user.displayName || user.email || "U")[0].toUpperCase()}
              </div>
              <div>
                <h1 style={styles.userName}>{user.displayName || "Покупатель"}</h1>
                <p style={styles.userEmail}>{user.email}</p>
                <div style={styles.loyaltyBadge}>Gold Member • 520 баллов</div>
              </div>
            </header>

            <div style={styles.tabSwitcher}>
              {profileSections.map(sec => (
                <button 
                  key={sec}
                  onClick={() => setActiveProfileSection(sec)}
                  style={{ ...styles.tabBtn, ...(activeProfileSection === sec ? styles.tabBtnActive : {}) }}
                >
                  {sec}
                </button>
              ))}
            </div>

            <div style={styles.card}>
              {activeProfileSection === "Личные данные" && (
                <div style={styles.detailsGrid}>
                  <div style={styles.detailRow}><span>Имя</span><b>{user.displayName || "Не указано"}</b></div>
                  <div style={styles.detailRow}><span>Email</span><b>{user.email}</b></div>
                  <div style={styles.detailRow}><span>Телефон</span><b>+7 (999) 123-45-67</b></div>
                  <button style={styles.editBtn}>Редактировать</button>
                </div>
              )}
              {activeProfileSection === "Адреса" && (
                <div style={styles.detailsGrid}>
                  <p style={{color: "#888"}}>У вас сохранен 1 адрес</p>
                  <div style={styles.addressBox}>
                    <b>Дом</b>
                    <p>г. Москва, ул. Ленина, д. 10, кв. 25</p>
                  </div>
                  <button style={styles.editBtn}>+ Добавить адрес</button>
                </div>
              )}
              {activeProfileSection === "Безопасность" && (
                <div style={styles.detailsGrid}>
                  <div style={styles.detailRow}><span>Пароль</span><b>••••••••••••</b></div>
                  <button style={styles.editBtn}>Изменить пароль</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: CART */}
        {activeTab === "Cart" && (
          <div style={styles.section}>
            <h2 style={styles.title}>Ваша корзина</h2>
            <div style={styles.cartContent}>
              <div style={styles.cartList}>
                {cart.length > 0 ? cart.map(item => (
                  <div key={item.id} style={styles.cartItem}>
                    <div style={styles.itemImg}>{item.img}</div>
                    <div style={styles.itemInfo}>
                      <div style={styles.itemName}>{item.name}</div>
                      <div style={styles.itemSize}>Размер: {item.size}</div>
                    </div>
                    <div style={styles.itemPrice}>{item.price} ₽</div>
                    <button 
                      style={styles.removeBtn}
                      onClick={() => setCart(cart.filter(i => i.id !== item.id))}
                    >
                      ✕
                    </button>
                  </div>
                )) : <p style={styles.emptyText}>Корзина пуста</p>}
              </div>
              
              <div style={styles.summaryCard}>
                <h3>Итого</h3>
                <div style={styles.sumRow}><span>Товары</span><span>{totalCartPrice} ₽</span></div>
                <div style={styles.sumRow}><span>Доставка</span><span>Бесплатно</span></div>
                <div style={styles.totalRow}>
                  <span>К оплате</span>
                  <span>{totalCartPrice} ₽</span>
                </div>
                <button style={styles.checkoutBtn} disabled={cart.length === 0}>
                  Оформить заказ
                </button>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: ORDERS */}
        {activeTab === "Orders" && (
          <div style={styles.section}>
            <h2 style={styles.title}>История заказов</h2>
            <div style={styles.ordersList}>
              {orders.map(order => (
                <div key={order.id} style={styles.orderCard}>
                  <div style={styles.orderHeader}>
                    <b>{order.id}</b>
                    <span style={{ 
                      ...styles.statusTag, 
                      color: order.status === "В пути" ? "#3b82f6" : "#4ade80",
                      background: order.status === "В пути" ? "#3b82f615" : "#4ade8015"
                    }}>
                      {order.status}
                    </span>
                  </div>
                  <div style={styles.orderBody}>
                    <span>{order.date} • {order.items} товара</span>
                    <b>{order.total} ₽</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

const styles: Record<string, any> = {
  root: { display: "flex", minHeight: "100vh", background: "#fcfcfc", color: "#1a1a1a", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" },
  sidebar: { width: 260, borderRight: "1px solid #eee", padding: "40px 24px", display: "flex", flexDirection: "column", background: "#fff", position: "sticky", top: 0, height: "100vh" },
  logoMark: { fontSize: 24, fontWeight: 900, marginBottom: 40, letterSpacing: "-1px" },
  sideNav: { display: "flex", flexDirection: "column", gap: 8, flex: 1 },
  navItem: { padding: "14px 18px", borderRadius: 12, border: "none", background: "transparent", color: "#666", textAlign: "left", cursor: "pointer", fontSize: 15, transition: "0.2s" },
  navItemActive: { background: "#1a1a1a", color: "#fff", fontWeight: "600" },
  sidebarBottom: { borderTop: "1px solid #eee", paddingTop: 20 },
  logoutLink: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: 14, fontWeight: "500" },

  main: { flex: 1, padding: "60px 80px", maxWidth: 1100 },
  section: { animation: "fadeIn 0.3s ease" },
  title: { fontSize: 32, fontWeight: 800, marginBottom: 30, letterSpacing: "-0.5px" },

  profileHeader: { display: "flex", alignItems: "center", gap: 24, marginBottom: 40 },
  avatar: { width: 80, height: 80, borderRadius: "50%", background: "#1a1a1a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, fontWeight: "700" },
  userName: { fontSize: 28, fontWeight: 800, margin: 0 },
  userEmail: { color: "#888", fontSize: 15, marginTop: 4 },
  loyaltyBadge: { display: "inline-block", background: "#f5f5f7", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: "600", marginTop: 12 },

  tabSwitcher: { display: "flex", gap: 25, borderBottom: "1px solid #eee", marginBottom: 30 },
  tabBtn: { paddingBottom: 12, background: "none", border: "none", color: "#888", cursor: "pointer", fontSize: 15, transition: "0.2s" },
  tabBtnActive: { color: "#1a1a1a", borderBottom: "2px solid #1a1a1a", fontWeight: "600" },

  card: { background: "#fff", border: "1px solid #eee", borderRadius: 24, padding: "30px" },
  detailsGrid: { display: "flex", flexDirection: "column", gap: 20 },
  detailRow: { display: "flex", justifyContent: "space-between", paddingBottom: 15, borderBottom: "1px solid #f5f5f5" },
  addressBox: { padding: "16px", background: "#f9f9f9", borderRadius: 12 },
  editBtn: { alignSelf: "flex-start", padding: "10px 20px", borderRadius: 10, border: "1px solid #ddd", background: "none", cursor: "pointer", fontSize: 14, fontWeight: "500" },

  cartContent: { display: "grid", gridTemplateColumns: "1fr 340px", gap: 40 },
  cartList: { display: "flex", flexDirection: "column", gap: 16 },
  cartItem: { display: "flex", alignItems: "center", gap: 20, background: "#fff", padding: "20px", borderRadius: 20, border: "1px solid #eee" },
  itemImg: { width: 60, height: 60, background: "#f0f0f0", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 },
  itemInfo: { flex: 1 },
  itemName: { fontWeight: "700", fontSize: 16 },
  itemSize: { fontSize: 13, color: "#888", marginTop: 4 },
  itemPrice: { fontWeight: "800", fontSize: 16 },
  removeBtn: { background: "none", border: "none", color: "#ccc", cursor: "pointer", fontSize: 18 },

  summaryCard: { background: "#fff", border: "1px solid #1a1a1a", padding: "30px", borderRadius: 24, height: "fit-content" },
  sumRow: { display: "flex", justifyContent: "space-between", marginBottom: 12, color: "#666" },
  totalRow: { display: "flex", justifyContent: "space-between", marginTop: 20, paddingTop: 20, borderTop: "1px solid #eee", fontSize: 20, fontWeight: "800" },
  checkoutBtn: { width: "100%", padding: "18px", background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 14, fontWeight: "700", marginTop: 24, cursor: "pointer" },

  ordersList: { display: "flex", flexDirection: "column", gap: 12 },
  orderCard: { background: "#fff", border: "1px solid #eee", padding: "24px", borderRadius: 20 },
  orderHeader: { display: "flex", justifyContent: "space-between", marginBottom: 16 },
  statusTag: { padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: "700" },
  orderBody: { display: "flex", justifyContent: "space-between", alignItems: "center" },

  loadingScreen: { height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#fff", color: "#888" },
  emptyText: { textAlign: "center", padding: "40px", color: "#999" }
};