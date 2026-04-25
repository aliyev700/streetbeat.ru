"use client";


import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import ProductSwiper from "@/components/Swipers/Brandsswiper";
import Link from "next/dist/client/link";
import Image from "next/image";

export default function Home() {
  
  return (
    <>
      <Navbar />

      <div className="flex flex-col gap-6 min-h-screen">

        <Link href="/new-collection" onClick={() => console.log("Clicked on promo image")}>
          <img
            src="https://static.street-beat.ru/upload/iblock/338/qtznq0acmk5auhh4sq297gonfn7t9vc6.jpg"
            alt="Promo"
            className="w-full h-95 object-cover cursor-pointer transition duration-300 hover:brightness-75"
          />
        </Link>



        <div className="w-full grid grid-cols-3 h-[450px]">
        
          <div className="relative overflow-hidden">
            <img
              src="https://static.street-beat.ru/upload/iblock/dc8/z0tny9zn5cir28u9f3b87wvtzev8dnc1.jpg"
              alt="Nike Air Force 1"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-6 flex flex-col gap-3  left-6 z-10">
              <p className="text-gray-300 text-sm mb-1">Актуальная классика</p>
              <h2 className="text-white font-extrabold text-3xl mb-4">
                Nike Air Force 1
              </h2>
              <button className="bg-white w-20 h-8 text-black text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                Смотреть
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <img
              src="https://static.street-beat.ru/upload/iblock/a36/jhxp0irrhqxb7z2ajm6a1yttq2t8zgo6.jpg"
              alt="Nike Air Force 1"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-6 flex flex-col gap-3  left-6 z-10">
              <h2 className="text-white font-extrabold text-3xl mb-4">Акция</h2>
              <button className="bg-white   w-20 h-8 text-black text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                Смотреть
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <img
              src="https://static.street-beat.ru/upload/iblock/834/6g7krsj8xksbtklq7zgsoc8z3h2hafea.jpg"
              alt="Nike Air Force 1"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0  bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-6 flex flex-col gap-3  left-6 z-10">
              <p className="text-gray-300 text-sm mb-1">Ретро модели</p>
              <h2 className="text-white font-extrabold text-3xl mb-4">
                adidas Samba
              </h2>
              <button className="bg-white w-20 h-8 text-black text-sm font-semibold rounded-xl hover:bg-gray-200 transition-colors">
                Смотреть
              </button>
            </div>
          </div>
        </div>

        <div className="py-1 flex justify-center align-middle">
          <ProductSwiper />
        </div>

        <div className="w-full overflow-hidden flex justify-center  relative mb-6">
          <img
            className="w-325  shadow-xl  rounded-2xl h-auto"
            src="https://static.street-beat.ru/upload/iblock/fa5/sqsybt7kc0667fpevwi42jjp05x2dpe1.jpg"
            alt=""
          />
        </div>

        <div className="w-full   gap-8  flex justify-center grid-cols-6 h-[450px]">
          <img
            className="rounded-2xl "
            src="https://static.street-beat.ru/upload/iblock/30e/tuz45rquecjlvi0fla1lknr2le1ja82c.jpg"
            alt=""
          />

          <img
            className="rounded-2xl"
            src="https://static.street-beat.ru/upload/iblock/a4c/regfhdgvgc275seda3i2lnayv4rwxzih.jpg"
            alt=""
          />

          <img
            className="rounded-2xl"
            src="https://static.street-beat.ru/upload/iblock/ca1/1bvrqisz2q7x3z9i2xgjsj31sz1fyjj0.jpg"
            alt=""
          />

          <img
            className="rounded-2xl"
            src="https://static.street-beat.ru/upload/iblock/b51/ndh2d3a1e12g6143naddgy34y1m3w0ry.jpg"
            alt=""
          />
        </div>

        <ul className="flex justify-center gap-12">
          <li>
            <a className="flex flex-row items-center gap-6 bg-gray-200 rounded-xl w-[400px] group">
              <div className="w-40 h-40 overflow-hidden rounded-xl bg-transparent">
                <img
                  alt="Обувь"
                  src="https://static.street-beat.ru/upload/resize_cache/iblock/d84/320_320_1/pgju0k3cg7z5r28zc0ltfhivp2kzgldr.jpg"
                  
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              <h2 className="text-3xl font-medium">Обувь</h2>
            </a>
          </li>
          <li>
            <a className="flex flex-row items-center gap-6 bg-gray-200 rounded-xl w-[400px] group">
              <div className="w-40 h-40 overflow-hidden rounded-xl bg-transparent">
                <img
                  alt="Одежда"
                  src="https://static.street-beat.ru/upload/resize_cache/iblock/be4/320_320_1/0ddc52k07rr3dyji28jsdrbme4fqo5rn.jpg"
                
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              <h2 className="text-3xl font-medium">Одежда</h2>
            </a>
          </li>
          <li>
            <a className="flex flex-row items-center gap-6 bg-gray-200 rounded-xl w-[400px] group">
              <div className="w-40 h-40 overflow-hidden rounded-xl bg-transparent">
                <img
                  alt="Аксессуары"
                  src="https://static.street-beat.ru/upload/resize_cache/iblock/114/320_320_1/zwtje3buk5tzz2ityzvx3qo7myi83yuj.jpg"
                
                  className="w-full h-full object-cover mix-blend-multiply"
                />
              </div>
              <h2 className="text-3xl font-medium">Аксессуары</h2>
            </a>
          </li>
        </ul>

        <div className=" flex items-center justify-center bg-gray-200 h-[340px] overflow-hidden align-middle">
          <div className="flex justify-center gap-[24px]  h-[300px]">
            <div className="flex-1 bg-white shadow-lg rounded-2xl overflow-hidden">
              <a className="flex flex-col h-full">
                <h2 className="text-xl text-center font-bold py-2">2000</h2>
                <div className="flex-1 overflow-hidden">
                  <img
                    alt="2000"
                    src="https://static.street-beat.ru/upload/resize_cache/iblock/e33/240_360_1/k91eo59yqc4fnzsz0ujdluosvf679rug.jpg"
                    srcSet="https://static.street-beat.ru/upload/iblock/e33/k91eo59yqc4fnzsz0ujdluosvf679rug.jpg 2x"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm text-center text-gray-500 py-2">
                  New Balance
                </h3>
              </a>
            </div>

            <div className="flex-1 bg-white shadow-lg rounded-2xl overflow-hidden">
              <a className="flex flex-col h-full">
                <h2 className="text-xl text-center font-bold py-2">Retrorun</h2>
                <div className="flex-1 overflow-hidden">
                  <img
                    alt="Retrorun"
                    src="https://static.street-beat.ru/upload/resize_cache/iblock/27c/240_360_1/it61gawj31amuwed6lddlsncpckta3ay.jpg"
                    srcSet="https://static.street-beat.ru/upload/iblock/27c/it61gawj31amuwed6lddlsncpckta3ay.jpg 2x"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm text-center text-gray-500 py-2">
                  STREETBEAT
                </h3>
              </a>
            </div>

            <div className="flex-1 bg-white shadow-lg rounded-2xl overflow-hidden">
              <a className="flex flex-col h-full">
                <h2 className="text-xl text-center font-bold py-2">
                  Air Max Portal
                </h2>
                <div className="flex-1 overflow-hidden">
                  <img
                    alt="Air Max Portal"
                    src="https://static.street-beat.ru/upload/resize_cache/iblock/53f/240_360_1/deicy04c945hi6vg6ij84719wapka41r.jpg"
                    srcSet="https://static.street-beat.ru/upload/iblock/53f/deicy04c945hi6vg6ij84719wapka41r.jpg 2x"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm text-center text-gray-500 py-2">Nike</h3>
              </a>
            </div>

            <div className="flex-1 bg-white shadow-lg rounded-2xl overflow-hidden">
              <a className="flex flex-col h-full">
                <h2 className="text-xl text-center font-bold py-2">
                  Air Jordan 1
                </h2>
                <div className="flex-1 overflow-hidden">
                  <img
                    alt="Air Jordan 1"
                    src="https://static.street-beat.ru/upload/resize_cache/iblock/13a/240_360_1/dmtvhx7x0pf94dvhak2u95ux1rsyn1rd.jpg"
                    srcSet="https://static.street-beat.ru/upload/iblock/13a/dmtvhx7x0pf94dvhak2u95ux1rsyn1rd.jpg 2x"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm text-center text-gray-500 py-2">
                  Jordan
                </h3>
              </a>
            </div>

            <div className="flex-1 bg-white shadow-lg rounded-2xl overflow-hidden">
              <a className="flex flex-col h-full">
                <h2 className="text-xl text-center font-bold py-2">Gazelle</h2>
                <div className="flex-1 overflow-hidden">
                  <img
                    alt="Gazelle"
                    src="https://static.street-beat.ru/upload/resize_cache/iblock/8fb/240_360_1/3zfnszldbck3qm71o03fmqxbk8e3ezot.jpg"
                    srcSet="https://static.street-beat.ru/upload/iblock/8fb/3zfnszldbck3qm71o03fmqxbk8e3ezot.jpg 2x"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-sm text-center text-gray-500 py-2">
                  adidas
                </h3>
              </a>
            </div>
          </div>
        </div>





        <div className="flex justify-center text-center relative mb-6">
          <p className="font-bold text-l"> Подпишитесь на Street Beat в <a className="text-blue-600 underline" href="#">Дзене</a>, <a  className="text-blue-600 underline"  href="#">Youtube</a>, <a  className="text-blue-600 underline"  href="#">ВКонтакте</a> и <a  className="text-blue-600 underline"  href="#">Telegram</a>, чтобы не пропустить свежие посты, а также новости наших магазинов, <br /> распродажи и приглашения на закрытые мероприятия Street Beat</p>
         
        
        </div>



        <div className="flex justify-center items-center gap-8 " >

          <div className="flex justify-center gap-5 rounded-2xl   items-center bg-[#eaeaea] h-[300px] w-[630px] overflow-hidden align-middle">

            <div className="w-80 h-80 overflow-hidden rounded-xl bg-transparent">
              <img src="https://static.street-beat.ru/upload/resize_cache/iblock/f1a/644_644_1/embrdqrf9qr0kog9vpf2k6gwxb123zll.jpg" alt="" />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[12px]">ЭЛЕКТРОННЫЕ ПОДАРОЧНЫЕ КАРТЫ</p>
              <h2 className="text-[26px] font-extrabold">Для корпоративных клиентов</h2>
              <p className="text-[15px]">Дарите кроссовки от топовых брендов, а <br /> также одежду и аксессуары, <br /> вдохновленные спортом и ярким образом <br /> жизни, вашим сотрудникам, клиентам и <br /> партнерам</p>

              <button className="border bg-black text-white w-[280px] font-bold h-[40px] rounded-2xl">узнать больше</button>
            </div>




          </div>


          <div className="flex justify-center gap-5  rounded-2xl  items-center bg-[#3068e3] text-white h-[300px] w-[630px] overflow-hidden align-middle">

            <div className="overflow-hidden  bg-transparent">
              <img className="h-[300px] w-[670px] object-cover" src="https://static.street-beat.ru/upload/resize_cache/iblock/90a/644_644_1/3n4zjhn6oho6f9avd2430he3tz155xs0.jpg" alt="" />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[12px]">#TRUEBEAT</p>
              <h2 className="text-[26px] font-extrabold">Вся правда о товаре</h2>
              <p className="text-[15px]">Вся продукция, представленная в магазинах Street Beat и Hiker, является оригинальной и сертифицированной.</p>

              <button className=" bg-black text-white w-[280px] font-bold h-[40px] rounded-2xl">Смотреть</button>
            </div>




          </div>

        </div>


        <div className="flex justify-center items-center gap-8 " >

          <div className="flex justify-center gap-5 rounded-2xl   items-center bg-[#e32237] text-white h-[300px] w-[630px] overflow-hidden align-middle">

            <div className="w-80 h-80 overflow-hidden rounded-xl bg-transparent">
              <img className="h-full w-full object-cover" src="https://static.street-beat.ru/upload/resize_cache/iblock/0be/644_644_1/q9zarupkyxfwo5187iz7e7xs04331ee4.jpg" alt="" />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[12px]">ЭЛЕКТРОННАЯ ПОДАРОЧНАЯ КАРТА</p>
              <h2 className="text-[26px] font-extrabold">Кроссовки в карман не положишь</h2>
              <p className="text-[15px]">А карта и в телефон помещается!</p>

              <button className=" bg-black text-white w-[280px] font-bold h-[40px] rounded-2xl">узнать больше</button>
            </div>




          </div>


          <div className="flex justify-center gap-5  rounded-2xl  items-center bg-[#eaeaea] h-[300px] w-[630px] overflow-hidden align-middle">

            <div className="w-100 h-80 overflow-hidden rounded-xl bg-transparent">
              <img className="h-full w-[500px] object-cover" src="https://static.street-beat.ru/upload/resize_cache/iblock/ece/644_644_1/wk8ygduez2z7p6vg82jvtlp9fckfmw1i.jpg" alt="" />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-[12px]">ЭЛЕКТРОННЫЕ ПОДАРОЧНЫЕ КАРТЫ</p>
              <h2 className="text-[26px] font-extrabold">Накапливайте и используйте бонусы</h2>
              <p className="text-[15px]">Дарите кроссовки от топовых брендов, а <br /> также одежду и аксессуары, <br /> вдохновленные спортом и ярким образом <br /> жизни, вашим сотрудникам, клиентам и <br /> партнерам</p>

              <button className="border bg-black text-white w-[280px] font-bold h-[40px] rounded-2xl">узнать больше</button>
            </div>




          </div>

        </div>







      <Footer />

    
      </div>


      

    






    </>
  );
}
