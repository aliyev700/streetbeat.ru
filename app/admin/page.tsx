"use client";
import React, { useState, useEffect } from "react";
import { FileText, Trash2, ExternalLink, Briefcase, MessageSquare, Newspaper, Lock, Plus, Footprints, Shirt, X, CheckCircle2, CreditCard,   } from "lucide-react";

type Section = "blog" | "applications" | "vacancies" | "shoes" | "clothes" | "payments";

const CATEGORIES = ["Куртки", "Толстовки", "Футболки", "Джинсы", "Штаны", "Шорты", "Аксессуары"];
const BRANDS = ["Nike", "adidas", "New Balance", "Puma", "Reebok", "Vans", "The North Face", "Carhartt"];
const PRESET_SIZES_CLOTHES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];




const SHOE_BRANDS = ["Nike", "adidas", "New Balance", "Puma", "Reebok", "Vans", "The North Face", "Jordan", "Carhartt", "STREETBEAT"];
const SHOE_CATEGORIES = ["Кроссовки", "Ботинки", "Сандалии", "Слипоны", "Кеды", "Беговые"];
const PRESET_SIZES_SHOES = ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"];

interface BlogPost {
  image: string | Blob | undefined;
  _id?: string;
  title: string;
  slug: string;
  status: "published" | "draft";
}

interface Application {
  _id: string;
  name: string;
  phone: string;
  email: string;
  resume: string; 
  position: string;
  status: "new" | "reviewed" | "rejected";
  createdAt: string;
}

interface VacancyItem {
  _id: string;
  title: string;
  location: string;
}

interface ShoesPage{
  image: string;  
  price: number;
  hoverImage: string;
  title: string;
}

interface ClothesPage{
  image: string;  
  price: number;

  title: string;
}

interface Payment {
  _id: string;
  userId: string;
  email: string;
  amount: number;
  receiptUrl: string; 
  status: "pending" | "confirmed" | "rejected";
  createdAt: string;
}


const statusStyles: Record<string, { bg: string; color: string; label: string }> = {
  published:  { bg: "#DCFCE7", color: "#15803D", label: "Published" },
  draft:      { bg: "#F3F4F6", color: "#6B7280", label: "Draft" },
  new:        { bg: "#DBEAFE", color: "#1D4ED8", label: "Новая" },
  reviewed:   { bg: "#FEF9C3", color: "#CA8A04", label: "Просмотрена" },
  rejected:   { bg: "#FEE2E2", color: "#DC2626", label: "Отклонена" },
};

function Badge({ status }: { status: string }) {
  const cfg = statusStyles[status] || { bg: "#F3F4F6", color: "#374151", label: status };
  return (
    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider" style={{ background: cfg.bg, color: cfg.color }}>
      {cfg.label}
    </span>
  );
}

function BlogSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [showForm, setShowForm] = useState(false);
  
 
  const [form, setForm] = useState({ 
    title: "", 
    slug: "", 
    status: "draft" as const, 
    image: "",
    excerpt: "" 
  });

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/blog");
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
        onCountChange(data.length);
      }
    } catch (err) { console.error("Ошибка загрузки блога:", err); }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handleSave = async () => {
    if (!form.title || !form.image) return alert("Введите заголовок и URL изображения");
    
    try {
      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          slug: form.slug || form.title.toLowerCase().replace(/\s+/g, "-")
        }),
      });

      if (res.ok) { 
      
        setForm({ title: "", slug: "", status: "draft", image: "", excerpt: "" }); 
        setShowForm(false); 
        fetchPosts(); 
      }
    } catch (err) {
      console.error("Ошибка сохранения:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить пост?")) return;
    await fetch("/api/blog", { 
      method: "DELETE", 
      headers: { "Content-Type": "application/json" }, 
      body: JSON.stringify({ id }) 
    });
    fetchPosts();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-black italic uppercase tracking-tighter">Статьи Блога</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2 hover:bg-[#f15923] transition-colors"
        >
          {showForm ? "Закрыть" : <><Plus size={14}/> Новый пост</>}
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4 shadow-inner">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Заголовок</p>
               <input 
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" 
                value={form.title} 
                onChange={e => setForm({ ...form, title: e.target.value })} 
               />
            </div>
            <div className="space-y-1">
               <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Slug (URL)</p>
               <input 
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" 
                placeholder="автоматически" 
                value={form.slug} 
                onChange={e => setForm({ ...form, slug: e.target.value })} 
               />
            </div>
            <div className="space-y-1 md:col-span-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">URL Изображения</p>
               <input 
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" 
                placeholder="https://images.unsplash.com/..."
                value={form.image} 
                onChange={e => setForm({ ...form, image: e.target.value })} 
               />
            </div>
            <div className="space-y-1 md:col-span-2">
               <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Краткое описание (Excerpt)</p>
               <textarea 
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all h-20 resize-none" 
                value={form.excerpt} 
                onChange={e => setForm({ ...form, excerpt: e.target.value })} 
               />
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <select 
              className="bg-white border border-gray-200 p-2.5 rounded-xl text-xs font-bold uppercase outline-none cursor-pointer" 
              value={form.status} 
              onChange={e => setForm({...form, status: e.target.value as any})}
            >
              <option value="draft">📁 Черновик</option>
              <option value="published">🚀 Опубликовано</option>
            </select>
            <button 
              onClick={handleSave} 
              className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all shadow-lg shadow-yellow-100"
            >
              Сохранить
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Превью</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Заголовок</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Статус</th>
              <th className="p-4"></th>
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
               <tr><td colSpan={4} className="p-10 text-center text-gray-300 font-bold uppercase italic text-xs">Статей пока нет</td></tr>
            ) : posts.map(post => (
              <tr key={post._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4 w-20">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                    <img src={post.image} className="w-full h-full object-cover" alt="" onError={(e) => (e.currentTarget.src = "https://placehold.co/100x100?text=Error")} />
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm font-bold text-gray-900">{post.title}</div>
                  <div className="text-[10px] text-gray-400 font-mono">{post.slug}</div>
                </td>
                <td className="p-4">
                   <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {post.status === 'published' ? 'Live' : 'Draft'}
                   </span>
                </td>
                <td className="p-4 text-right">
                  <button onClick={() => handleDelete(post._id!)} className="text-gray-300 hover:text-red-500 transition-colors p-2">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function VacanciesSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [vacs, setVacs] = useState<VacancyItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", location: "" });

  const fetchVacs = async () => {
    const res = await fetch("/api/vacancies");
    if (res.ok) {
      const data = await res.json();
      setVacs(data);
      onCountChange(data.length);
    }
  };

  useEffect(() => { fetchVacs(); }, []);

  const handleSave = async () => {
    if (!form.title || !form.location) return alert("Заполни поля");
    const res = await fetch("/api/vacancies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) { setForm({ title: "", location: "" }); setShowForm(false); fetchVacs(); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить вакансию?")) return;
    await fetch("/api/vacancies", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetchVacs();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-black italic uppercase tracking-tighter">Управление Вакансиями</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2">
          {showForm ? "Закрыть" : <><Plus size={14}/> Добавить</>}
        </button>
      </div>

      {showForm && (
        <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 mb-6 flex flex-col md:flex-row gap-3">
          <input className="flex-1 bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="Название (напр. Продавец)" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
          <input className="flex-1 bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="Город" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
          <button onClick={handleSave} className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">Сохранить</button>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Вакансия</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Локация</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {vacs.map(v => (
              <tr key={v._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-4 text-sm font-bold">{v.title}</td>
                <td className="p-4 text-sm text-gray-500 font-medium">{v.location}</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleDelete(v._id)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function ApplicationsSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [apps, setApps] = useState<Application[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const fetchApps = async () => {
    const res = await fetch("/api/applications");
    if (res.ok) {
      const data = await res.json();
      setApps(data);
      onCountChange(data.length);
    }
  };

  useEffect(() => { fetchApps(); }, []);

  const openResume = (base64: string) => {
    const win = window.open();
    win?.document.write(`<iframe src="${base64}" frameborder="0" style="width:100%; height:100%;"></iframe>`);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Удалить анкету?")) return;
    await fetch("/api/applications", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
    fetchApps();
  };

  return (
    <div>
      <h2 className="text-xl font-black italic uppercase mb-6 tracking-tighter">Входящие отклики</h2>
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Кандидат</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Телефон</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Статус</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {apps.map(app => (
              <React.Fragment key={app._id}>
                <tr onClick={() => setExpanded(expanded === app._id ? null : app._id)} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors">
                  <td className="p-4 text-sm font-bold">{app.name}</td>
                  <td className="p-4 text-sm font-mono text-gray-600">{app.phone}</td>
                  <td className="p-4"><Badge status={app.status} /></td>
                  <td className="p-4 text-right flex justify-end gap-3">
                    <button onClick={(e) => { e.stopPropagation(); openResume(app.resume); }} className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-colors"><ExternalLink size={18} /></button>
                    <button onClick={(e) => { e.stopPropagation(); handleDelete(app._id); }} className="text-gray-300 hover:text-red-500 p-2 rounded-lg transition-colors"><Trash2 size={18} /></button>
                  </td>
                </tr>
                {expanded === app._id && (
                  <tr>
                    <td colSpan={4} className="p-6 bg-gray-50 border-b border-gray-100">
                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div className="space-y-1">
                          <p className="text-gray-400 uppercase font-bold tracking-widest">Email</p>
                          <p className="text-black font-medium">{app.email || "Не указан"}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="text-gray-400 uppercase font-bold tracking-widest">Дата отклика</p>
                          <p className="text-black font-medium">{new Date(app.createdAt).toLocaleString()}</p>
                        </div>
                        <div className="col-span-2 mt-4">
                           <button onClick={() => openResume(app.resume)} className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl font-bold hover:border-black transition-all">
                             <FileText size={14} /> Открыть резюме в новом окне
                           </button>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function ShoesSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [shoes, setShoes] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [sizeInput, setSizeInput] = useState("");
  const [form, setForm] = useState({
    image: "",
    hoverImage: "",
    price: "",
    title: "",
    description: "",
    brand: SHOE_BRANDS[0],
    category: SHOE_CATEGORIES[0],
    sizes: [] as string[],
  });
 
  const fetchShoes = async () => {
    const res = await fetch("/api/shoes");
    if (res.ok) {
      const data = await res.json();
      setShoes(data);
      onCountChange(data.length);
    }
  };
 
  useEffect(() => { fetchShoes(); }, []);
 
  const toggleSize = (size: string) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(size) ? f.sizes.filter((s) => s !== size) : [...f.sizes, size],
    }));
  };
 
  const addCustomSize = () => {
    const v = sizeInput.trim();
    if (!v || form.sizes.includes(v)) return;
    setForm((f) => ({ ...f, sizes: [...f.sizes, v] }));
    setSizeInput("");
  };
 
  const handleSave = async () => {
    if (!form.image || !form.price) return alert("Заполните обязательные поля");
    const res = await fetch("/api/shoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ image: "", hoverImage: "", price: "", title: "", description: "", brand: SHOE_BRANDS[0], category: SHOE_CATEGORIES[0], sizes: [] });
      setShowForm(false);
      fetchShoes();
    }
  };
 
  const handleDelete = async (id: string) => {
    if (!confirm("Удалить товар?")) return;
    await fetch("/api/shoes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchShoes();
  };
 
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-black italic uppercase tracking-tighter">Каталог Обуви</h2>
        <button onClick={() => setShowForm(!showForm)} className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2">
          {showForm ? "Закрыть" : <><Plus size={14} /> Добавить товар</>}
        </button>
      </div>
 
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 mb-6 space-y-5">
 
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">URL основной картинки *</p>
              <input className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="https://..." value={form.image} onChange={e => setForm({...form, image: e.target.value})} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">URL картинки при ховере</p>
              <input className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="https://... (необязательно)" value={form.hoverImage} onChange={e => setForm({...form, hoverImage: e.target.value})} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Название товара</p>
              <input className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="Например: Air Max 90" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Цена (руб) *</p>
              <input className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all" placeholder="0" type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} />
            </div>
          </div>
 
         
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Бренд</p>
              <select className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-black transition-all cursor-pointer" value={form.brand} onChange={e => setForm({...form, brand: e.target.value})}>
                {SHOE_BRANDS.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Категория</p>
              <select className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-black transition-all cursor-pointer" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                {SHOE_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
 
        
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Описание</p>
            <textarea rows={2} className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all resize-none" placeholder="Короткое описание..." value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          </div>
 
         
          <div className="space-y-3">
            <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Размеры EU</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_SIZES_SHOES.map(size => (
                <button key={size} type="button" onClick={() => toggleSize(size)}
                  className={`w-12 h-10 rounded-xl border-2 text-xs font-black transition-all ${form.sizes.includes(size) ? "bg-black text-white border-black" : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"}`}>
                  {size}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <input className="bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all w-40" placeholder="Свой размер..." value={sizeInput} onChange={e => setSizeInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addCustomSize()} />
              <button type="button" onClick={addCustomSize} className="px-4 py-2 bg-gray-100 hover:bg-black hover:text-white text-gray-600 rounded-xl text-xs font-black uppercase tracking-wider transition-all">+ Добавить</button>
            </div>
            {form.sizes.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {form.sizes.map(s => (
                  <span key={s} className="flex items-center gap-1 bg-black text-white text-xs font-black uppercase px-3 py-1.5 rounded-full">
                    {s}
                    <button onClick={() => setForm(f => ({...f, sizes: f.sizes.filter(x => x !== s)}))} className="hover:text-yellow-400 transition-colors ml-1"><X size={11} /></button>
                  </span>
                ))}
              </div>
            )}
          </div>
 
          {form.image && (
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-200">
              <img src={form.image} className="w-20 h-20 object-cover rounded-xl border border-gray-100" onError={e => (e.currentTarget.style.display = "none")} />
              <div>
                <p className="font-black text-sm">{form.title || "Без названия"}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{form.brand} · {form.category}</p>
                <p className="text-base font-black italic mt-1">{Number(form.price || 0).toLocaleString("ru-RU")} ₽</p>
                {form.sizes.length > 0 && <p className="text-[10px] text-gray-500 font-bold mt-1">Размеры: {form.sizes.join(", ")}</p>}
              </div>
            </div>
          )}
 
          <div className="flex justify-end">
            <button onClick={handleSave} className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all">Сохранить товар</button>
          </div>
        </div>
      )}
 

      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Фото</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Название</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Бренд</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Категория</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Размеры</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Цена</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {shoes.length === 0 ? (
              <tr><td colSpan={7} className="p-10 text-center text-gray-300 font-bold uppercase italic text-xs">Товаров пока нет</td></tr>
            ) : shoes.map(shoe => (
              <tr key={shoe._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-3"><img src={shoe.image} className="w-12 h-12 object-cover rounded-lg border border-gray-100" /></td>
                <td className="p-4 text-sm font-bold">{shoe.title || "—"}</td>
                <td className="p-4"><span className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">{shoe.brand || "—"}</span></td>
                <td className="p-4"><span className="bg-gray-100 text-gray-700 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">{shoe.category || "—"}</span></td>
                <td className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {shoe.sizes?.length > 0
                      ? shoe.sizes.map((s: string) => <span key={s} className="bg-gray-100 text-gray-600 text-[10px] font-black uppercase px-2 py-0.5 rounded-md">{s}</span>)
                      : <span className="text-gray-300 text-xs">—</span>}
                  </div>
                </td>
                <td className="p-4 text-sm font-black italic">{Number(shoe.price).toLocaleString("ru-RU")} ₽</td>
                <td className="p-4 text-right">
                  <button onClick={() => handleDelete(shoe._id)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


function ClothesSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [clothes, setClothes] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [sizeInput, setSizeInput] = useState("");
  const [form, setForm] = useState({
    image: "",
    hoverImage: "",
    price: "",
    title: "",
    description: "",
    category: CATEGORIES[0],
    brand: BRANDS[0],
    sizes: [] as string[],
  });
 
  const fetchClothes = async () => {
    const res = await fetch("/api/clothes");
    if (res.ok) {
      const data = await res.json();
      setClothes(data);
      onCountChange(data.length);
    }
  };
 
  useEffect(() => { fetchClothes(); }, []);
 
  const togglePresetSize = (size: string) => {
    setForm((f) => ({
      ...f,
      sizes: f.sizes.includes(size) ? f.sizes.filter((s) => s !== size) : [...f.sizes, size],
    }));
  };
 
  const addCustomSize = () => {
    const v = sizeInput.trim().toUpperCase();
    if (!v || form.sizes.includes(v)) return;
    setForm((f) => ({ ...f, sizes: [...f.sizes, v] }));
    setSizeInput("");
  };
 
  const removeSize = (size: string) => {
    setForm((f) => ({ ...f, sizes: f.sizes.filter((s) => s !== size) }));
  };
 
  const handleSave = async () => {
    if (!form.image || !form.price) return alert("Заполните обязательные поля (фото и цена)");
    const res = await fetch("/api/clothes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setForm({ image: "", hoverImage: "", price: "", title: "", description: "", category: CATEGORIES[0], brand: BRANDS[0], sizes: [] });
      setShowForm(false);
      fetchClothes();
    }
  };
 
  const handleDelete = async (id: string) => {
    if (!confirm("Удалить товар?")) return;
    await fetch("/api/clothes", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    fetchClothes();
  };
 
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-black italic uppercase tracking-tighter">Каталог Одежды</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-black text-white px-4 py-2 rounded-xl text-xs font-bold uppercase flex items-center gap-2"
        >
          {showForm ? "Закрыть" : <><Plus size={14} /> Добавить товар</>}
        </button>
      </div>
 
      {showForm && (
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 mb-6 space-y-5">
 
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">URL основной картинки *</p>
              <input
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all"
                placeholder="https://..."
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">URL картинки при ховере</p>
              <input
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all"
                placeholder="https://... (необязательно)"
                value={form.hoverImage}
                onChange={(e) => setForm({ ...form, hoverImage: e.target.value })}
              />
            </div>
          </div>
 
   
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Название товара</p>
              <input
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all"
                placeholder="Например: Зимняя куртка"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Цена (руб) *</p>
              <input
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all"
                placeholder="0"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
            </div>
          </div>
 
        
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Категория</p>
              <select
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-black transition-all cursor-pointer"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {CATEGORIES.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Бренд</p>
              <select
                className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm font-bold outline-none focus:border-black transition-all cursor-pointer"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
              >
                {BRANDS.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>
 
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Описание товара</p>
            <textarea
              rows={3}
              className="w-full bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all resize-none"
              placeholder="Короткое описание материала, особенностей..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
 
          
          <div className="space-y-3">
            <p className="text-[10px] font-bold text-gray-400 uppercase ml-1">Доступные размеры</p>
 
           
            <div className="flex flex-wrap gap-2">
              {PRESET_SIZES_CLOTHES.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => togglePresetSize(size)}
                  className={`px-4 py-2 rounded-xl border-2 text-xs font-black uppercase tracking-wider transition-all ${
                    form.sizes.includes(size)
                      ? "bg-black text-white border-black"
                      : "bg-white text-gray-500 border-gray-200 hover:border-black hover:text-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
 
           
            <div className="flex gap-2">
              <input
                className="bg-white border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-black transition-all w-40"
                placeholder="Свой размер..."
                value={sizeInput}
                onChange={(e) => setSizeInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addCustomSize()}
              />
              <button
                type="button"
                onClick={addCustomSize}
                className="px-4 py-2 bg-gray-100 hover:bg-black hover:text-white text-gray-600 rounded-xl text-xs font-black uppercase tracking-wider transition-all"
              >
                + Добавить
              </button>
            </div>
 
           
            {form.sizes.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {form.sizes.map((s) => (
                  <span
                    key={s}
                    className="flex items-center gap-1 bg-black text-white text-xs font-black uppercase px-3 py-1.5 rounded-full"
                  >
                    {s}
                    <button onClick={() => removeSize(s)} className="hover:text-yellow-400 transition-colors ml-1">
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
 
       
          {form.image && (
            <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-200">
              <img
                src={form.image}
                className="w-20 h-20 object-cover rounded-xl border border-gray-100"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <div>
                <p className="font-black text-sm">{form.title || "Без названия"}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">{form.brand} · {form.category}</p>
                <p className="text-base font-black italic mt-1">{Number(form.price || 0).toLocaleString("ru-RU")} ₽</p>
                {form.sizes.length > 0 && (
                  <p className="text-[10px] text-gray-500 font-bold mt-1">Размеры: {form.sizes.join(", ")}</p>
                )}
              </div>
            </div>
          )}
 
          <div className="flex justify-end pt-2">
            <button
              onClick={handleSave}
              className="bg-yellow-400 text-black px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-all"
            >
              Сохранить товар
            </button>
          </div>
        </div>
      )}
 
     
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Фото</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Название</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Категория</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Бренд</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Размеры</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Цена</th>
              <th className="p-4 text-right"></th>
            </tr>
          </thead>
          <tbody>
            {clothes.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center text-gray-300 font-bold uppercase italic text-xs">
                  Товаров пока нет
                </td>
              </tr>
            ) : (
              clothes.map((cloth) => (
                <tr key={cloth._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="p-3">
                    <img src={cloth.image} className="w-12 h-12 object-cover rounded-lg border border-gray-100" />
                  </td>
                  <td className="p-4 text-sm font-bold">{cloth.title || "—"}</td>
                  <td className="p-4">
                    <span className="bg-gray-100 text-gray-700 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                      {cloth.category || "—"}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full">
                      {cloth.brand || "—"}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {cloth.sizes?.length > 0
                        ? cloth.sizes.map((s: string) => (
                            <span key={s} className="bg-gray-100 text-gray-600 text-[10px] font-black uppercase px-2 py-0.5 rounded-md">
                              {s}
                            </span>
                          ))
                        : <span className="text-gray-300 text-xs">—</span>}
                    </div>
                  </td>
                  <td className="p-4 text-sm font-black italic">
                    {Number(cloth.price).toLocaleString("ru-RU")} ₽
                  </td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(cloth._id)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}




import emailjs from "@emailjs/browser"; 

const EMAILJS_SERVICE_ID = "service_gl96cg6"; 
const EMAILJS_TEMPLATE_ID = "template_2y7qdii";
const EMAILJS_PUBLIC_KEY = "_i0W0jBjvRHh2NKqo";

function PaymentsSection({ onCountChange }: { onCountChange: (n: number) => void }) {
  const [payments, setPayments] = useState<any[]>([]);

  const fetchPayments = async () => {
    const res = await fetch("/api/admin/payments");
    if (res.ok) {
      const data = await res.json();
      setPayments(data);
      onCountChange(data.length);
    }
  };

  useEffect(() => { fetchPayments(); }, []);


  const sendConfirmationEmail = async (payment: any) => {
    try {
      const templateParams = {
        to_email: payment.email,
        amount: payment.amount,
        receipt_url: payment.receiptUrl,
        order_id: payment._id,
        status: "ПОДТВЕРЖДЕН", 
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      console.log("✉️ Письмо подтверждения отправлено клиенту!");
    } catch (error) {
      console.error("Ошибка отправки письма:", error);
    }
  };

  const handleStatus = async (payment: any, newStatus: string) => {
    const res = await fetch("/api/admin/payments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: payment._id, status: newStatus }),
    });

    if (res.ok) {
   
      if (newStatus === "confirmed") {
        await sendConfirmationEmail(payment);
      }
      fetchPayments();
    }
  };

  return (
    <div>
      <h2 className="text-xl font-black italic uppercase mb-6 tracking-tighter">Проверка Платежей</h2>
      <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Чек</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Пользователь / Сумма</th>
              <th className="p-4 text-[10px] font-bold text-gray-400 uppercase">Статус</th>
              <th className="p-4 text-right">Действия</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(p => (
              <tr key={p._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="p-3">
                  <a href={p.receiptUrl} target="_blank" rel="noreferrer">
                    <img src={p.receiptUrl} className="w-16 h-16 object-cover rounded-xl border-2 border-black hover:scale-110 transition-transform cursor-zoom-in" />
                  </a>
                </td>
                <td className="p-4">
                  <p className="text-sm font-bold">{p.email}</p>
                  <p className="text-lg font-black italic">{p.amount.toLocaleString()} ₽</p>
                </td>
                <td className="p-4">
                    
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${
                        p.status === 'confirmed' ? 'bg-green-100 text-green-600' : 
                        p.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                    }`}>
                        {p.status}
                    </span>
                </td>
                <td className="p-4 text-right">
                  {p.status === "pending" && (
                    <div className="flex justify-end gap-2">
                     
                      <button onClick={() => handleStatus(p, "confirmed")} className="bg-green-500 text-white p-2 rounded-lg hover:bg-black transition-colors">
                        ✓
                      </button>
                      <button onClick={() => handleStatus(p, "rejected")} className="bg-red-500 text-white p-2 rounded-lg hover:bg-black transition-colors">
                        ✕
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}




export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [section, setSection] = useState<Section>("vacancies");

  const [counts, setCounts] = useState({ 
    blog: 0, 
    applications: 0, 
    vacancies: 0, 
    shoes: 0, 
    clothes: 0,
    payments: 0 
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "streetbeat2025") { setIsLoggedIn(true); }
    else alert("Неверный пароль");
  };

  if (!isLoggedIn) return (
    <div className="min-h-screen bg-[#F5F5F3] flex items-center justify-center p-4">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded-[32px] border border-gray-200 w-full max-w-sm shadow-xl">
        <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white font-black mb-6 italic">SB</div>
        <h1 className="text-2xl font-black uppercase italic mb-2 tracking-tighter">Admin Login</h1>
        <p className="text-gray-400 text-xs mb-8 uppercase font-bold tracking-widest">Street Beat Control Panel</p>
        <div className="relative mb-6">
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="w-full bg-gray-50 border border-gray-200 p-4 rounded-2xl outline-none focus:border-black transition-all" />
          <Lock className="absolute right-4 top-4 text-gray-300" size={20} />
        </div>
        <button type="submit" className="w-full bg-black text-white font-black py-4 rounded-2xl uppercase tracking-widest hover:bg-yellow-400 hover:text-black transition-all">Войти</button>
      </form>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F5F5F3] font-sans text-black">
   
      <aside className="w-64 bg-white border-r border-gray-200 fixed h-full z-10">
        <div className="p-8">
           <div className="text-xl font-black italic uppercase tracking-tighter">Street Beat</div>
           <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Dashboard v2.1</p>
        </div>
        <nav className="px-4 space-y-1">
          {[
            { id: "payments", label: "Платежи", icon: <CreditCard size={18}/> },
            { id: "vacancies", label: "Вакансии", icon: <Briefcase size={18}/> },
            { id: "applications", label: "Отклики", icon: <MessageSquare size={18}/> },
            { id: "blog", label: "Блог", icon: <Newspaper size={18}/> },
            { id: "shoes", label: "Обувь", icon: <Footprints  size={18}/> },
            { id: "clothes", label: "Одежда", icon: <Shirt   size={18}/> }
          ].map((item) => (
            <button key={item.id} onClick={() => setSection(item.id as Section)} 
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${section === item.id ? "bg-black text-white shadow-lg" : "text-gray-400 hover:bg-gray-50 hover:text-black"}`}>
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>


      <main className="ml-64 flex-1 p-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10"> 
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Новые платежи</p>
            <p className="text-4xl font-black italic uppercase text-green-500">{counts.payments}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Вакансии</p>
            <p className="text-4xl font-black italic uppercase">{counts.vacancies}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Отклики</p>
            <p className="text-4xl font-black italic uppercase text-yellow-500">{counts.applications}</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Блог</p>
            <p className="text-4xl font-black italic uppercase">{counts.blog}</p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-gray-200 shadow-sm min-h-[600px]">
          
          {section === "payments" && <PaymentsSection onCountChange={n => setCounts(c => ({...c, payments: n}))} />}
          
          {section === "vacancies" && <VacanciesSection onCountChange={n => setCounts(c => ({...c, vacancies: n}))} />}
          {section === "applications" && <ApplicationsSection onCountChange={n => setCounts(c => ({...c, applications: n}))} />}
          {section === "blog" && <BlogSection onCountChange={n => setCounts(c => ({...c, blog: n}))} />}
          {section === "shoes" && <ShoesSection onCountChange={n => setCounts(c => ({...c, shoes: n}))} />}
          {section === "clothes" && <ClothesSection onCountChange={n => setCounts(c => ({...c, clothes: n}))} />}
        </div>
      </main>
    </div>
  );
}

function setForm(arg0: { title: string; slug: string; status: string; }) {
  throw new Error("Function not implemented.");
}
