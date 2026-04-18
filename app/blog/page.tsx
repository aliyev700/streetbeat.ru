"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import Link from "next/link";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  status: string;
  tags?: string[];
}

const TAGS = ["Все", "adidas", "Nike", "Converse", "Jordan Brand", "PUMA"];

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState("Все");

  useEffect(() => {
    async function loadPosts() {
      try {
        const res = await fetch("/api/blog");
        
        // Если прилетел HTML вместо JSON, выводим текст ошибки
        if (!res.ok) {
          throw new Error(`Ошибка сервера: ${res.status}`);
        }

        const data = await res.json();
        
        // ФИЛЬТР: Показывать только 'published'. 
        // Если ничего не видишь - временно закомментируй filter
        const onlyPublished = data.filter((p: BlogPost) => p.status === "published");
        setPosts(onlyPublished);
      } catch (err) {
        console.error("Не удалось загрузить посты:", err);
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  const filtered = activeTag === "Все" 
    ? posts 
    : posts.filter(p => p.tags?.includes(activeTag));

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <>
      <Navbar />
      <div className="max-w-350 mx-auto px-6 py-10 text-black">
        <h1 className="text-3xl font-bold mb-6">Блог</h1>

        {/* Теги */}
        <div className="flex gap-2 flex-wrap mb-8">
          {TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className="px-4 py-1.5 rounded-full text-sm font-semibold border transition-all"
              style={{
                background: activeTag === tag ? "#FACC15" : "#fff",
                borderColor: activeTag === tag ? "#FACC15" : "#E5E7EB",
              }}
            >
              {tag === "Все" ? tag : `# ${tag}`}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20">Загрузка...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            Постов не найдено. Проверьте, что у постов в БД стоит статус <b>"published"</b>.
          </div>
        ) : (
          <div className="space-y-4">
            {/* Верхняя сетка */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {featured && (
                <Link href={`/blog/${featured.slug}`} className="md:col-span-1 h-[300px] relative group rounded-2xl overflow-hidden">
                  <img src={featured.image || "https://placehold.co/600x400"} className="w-full h-full object-cover transition group-hover:scale-105" alt="" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                  <h2 className="absolute bottom-4 left-4 text-white font-bold text-lg">{featured.title}</h2>
                </Link>
              )}
              {rest.slice(0, 3).map(post => (
                <Link key={post._id} href={`/blog/${post.slug}`} className="h-[300px] border rounded-2xl overflow-hidden group shadow-sm bg-white">
                  <div className="h-2/3 overflow-hidden">
                    <img src={post.image || "https://placehold.co/400x300"} className="w-full h-full object-cover transition group-hover:scale-105" alt="" />
                  </div>
                  <div className="p-3 font-semibold text-sm">{post.title}</div>
                </Link>
              ))}
            </div>

            {/* Нижняя сетка */}
            {rest.length > 3 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {rest.slice(3).map(post => (
                  <Link key={post._id} href={`/blog/${post.slug}`} className="group">
                    <div className="h-45 rounded-2xl overflow-hidden border mb-2 shadow-sm bg-white">
                      <img src={post.image || "https://placehold.co/400x300"} className="w-full h-full object-cover transition group-hover:scale-105" alt="" />
                    </div>
                    <div className="text-sm font-medium line-clamp-2">{post.title}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}