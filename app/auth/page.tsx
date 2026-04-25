"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthContext";
import { Eye, EyeOff, ArrowRight } from "lucide-react";
type Mode = "login" | "register";
export default function AuthPage() {
  const router = useRouter();
  const { login, register } = useAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        if (!name.trim()) {
          setError("Введите имя");
          setLoading(false);
          return;
        }
        await register(email, password, name);
      }
      router.push("/account");
    } catch (err: any) {
      console.log("FULL ERROR:", err);

      const code = err?.code || err?.error?.code;

      const msg: Record<string, string> = {
        "auth/user-not-found": "Пользователь не найден",
        "auth/wrong-password": "Неверный пароль",
        "auth/email-already-in-use": "Email уже используется",
        "auth/weak-password": "Пароль слишком короткий (мин. 6 символов)",
        "auth/invalid-email": "Некорректный email",
        "auth/invalid-credential": "Неверный email или пароль",
        "auth/too-many-requests": "Слишком много попыток. Попробуйте позже",
      };

      setError(msg[code] || code || "Произошла ошибка");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F3] flex">
    
      <div className="hidden lg:flex lg:w-1/2 bg-black relative overflow-hidden flex-col justify-between p-16">
       
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)`,
            backgroundSize: "30px 30px",
          }}
        />
     
        <div className="absolute -bottom-8 -left-4 select-none pointer-events-none">
          <p className="text-[160px] font-black italic uppercase tracking-tighter text-white opacity-[0.06] leading-none">
            SB
          </p>
        </div>
      
        <div className="absolute top-0 right-0 w-1 h-full bg-yellow-400" /> 
     
        <div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center">
              <span className="text-black font-black italic text-lg">SB</span>
            </div>
            <div>
              <p className="text-white font-black italic uppercase tracking-tighter text-xl leading-none">
                Street Beat
              </p>
              <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.25em]">
                Official Store
              </p>
            </div>
          </div>
        </div>
     
        <div className="relative z-10">
          <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.3em] mb-4">
            Новый сезон
          </p>
          <h2 className="text-white font-black italic uppercase tracking-tighter text-6xl leading-[0.9] mb-6">
            Одежда
            <br />и обувь
            <br />
            <span className="text-yellow-400">2025</span>
          </h2>
          <p className="text-white/50 text-sm font-medium leading-relaxed max-w-xs">
            Войди в аккаунт чтобы отслеживать заказы, сохранять избранное и
            получать персональные предложения.
          </p>
        </div>
 
        <div className="flex flex-wrap gap-2 relative z-10">
          {["Nike", "adidas", "New Balance", "Vans", "The North Face"].map(
            (b) => (
              <span
                key={b}
                className="border border-white/20 text-white/50 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
              >
                {b}
              </span>
            ),
          )}
        </div>
      </div>
     
      <div className="flex-1 flex items-center justify-center p-6 lg:p-16">
        <div className="w-full max-w-md">
         
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center">
              <span className="text-yellow-400 font-black italic text-sm">
                SB
              </span>
            </div>
            <p className="font-black italic uppercase tracking-tighter text-xl">
              Street Beat
            </p>
          </div>
          
          <div className="flex bg-white rounded-2xl p-1 border border-gray-200 mb-10 gap-1">
            {(["login", "register"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-200 ${
                  mode === m
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-400 hover:text-black"
                }`}
              >
                {m === "login" ? "Войти" : "Регистрация"}
              </button>
            ))}
          </div>
         
          <div className="mb-8">
            <h1 className="text-4xl font-black italic uppercase tracking-tighter leading-tight mb-2">
              {mode === "login" ? "Добро\nпожаловать" : "Создай\nаккаунт"}
            </h1>
            <p className="text-gray-400 text-sm font-medium">
              {mode === "login"
                ? "Войди чтобы продолжить покупки"
                : "Регистрация займёт меньше минуты"}
            </p>
          </div>
         
          <form onSubmit={handleSubmit} className="space-y-4">
          
            {mode === "register" && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 ml-1">
                  Имя
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Иван Иванов"
                  required
                  className="w-full bg-white border-2 border-gray-200 focus:border-black outline-none p-4 rounded-2xl text-sm font-medium transition-all placeholder:text-gray-300"
                />
              </div>
            )}
           
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 ml-1">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@mail.ru"
                required
                className="w-full bg-white border-2 border-gray-200 focus:border-black outline-none p-4 rounded-2xl text-sm font-medium transition-all placeholder:text-gray-300"
              />
            </div>
           
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-[0.25em] text-gray-500 ml-1">
                Пароль
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-white border-2 border-gray-200 focus:border-black outline-none p-4 pr-12 rounded-2xl text-sm font-medium transition-all placeholder:text-gray-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-black transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
                <p className="text-red-500 text-xs font-bold">{error}</p>
              </div>
            )}
           
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all duration-200 mt-2 ${
                loading
                  ? "bg-gray-100 text-gray-300 cursor-not-allowed"
                  : "bg-black text-white hover:bg-yellow-400 hover:text-black active:scale-[0.98]"
              }`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {mode === "login" ? "Войти" : "Создать аккаунт"}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>
          
          <p className="text-center text-xs text-gray-400 font-medium mt-6">
            {mode === "login" ? "Нет аккаунта?" : "Уже есть аккаунт?"}{" "}
            <button
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
              className="text-black font-black uppercase tracking-widest underline underline-offset-2 hover:text-yellow-600 transition-colors"
            >
              {mode === "login" ? "Зарегистрируйся" : "Войти"}
            </button>
          </p>
         
          <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-center gap-2">
            <div className="w-7 h-7 bg-black rounded-lg flex items-center justify-center">
              <span className="text-yellow-400 font-black italic text-[10px]">
                StreetBeat
              </span>
            </div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              Street Beat © 2025
            </p>
          </div>
        </div>
      </div>
       
    </div>
  );
}
