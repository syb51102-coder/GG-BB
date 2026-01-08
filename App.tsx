
import React from 'react';
import Header from './components/Header';
import CoffeeCard from './components/CoffeeCard';
import FeatureItem from './components/FeatureItem';
import CoffeeQuiz from './components/CoffeeQuiz';
import { CoffeeProduct, Feature } from './types';
import { Instagram, Send, ArrowRight } from 'lucide-react';

const PRODUCTS: CoffeeProduct[] = [
  {
    id: '1',
    name: 'Cappuccino',
    description: '20% эспрессо, 40% молока и 40% молочной пенки.',
    price: 120,
    rating: 4.9,
    image: 'https://picsum.photos/seed/coffee1/400/400'
  },
  {
    id: '2',
    name: 'Latte',
    description: '30% эспрессо и 70% свежего молока.',
    price: 140,
    rating: 5.0,
    image: 'https://picsum.photos/seed/coffee2/400/400'
  },
  {
    id: '3',
    name: 'Mocha',
    description: '20% эспрессо, 50% горячего молока и 30% шоколада.',
    price: 140,
    rating: 4.7,
    image: 'https://picsum.photos/seed/coffee3/400/400'
  }
];

const FEATURES: Feature[] = [
  {
    id: 1,
    title: 'Высокое качество зерен',
    description: 'Наша страсть к кофе начинается с отбора зерен. Мы уделяем внимание каждой детали, чтобы в каждой чашке вы находили исключительное качество и удовольствие.'
  },
  {
    id: 2,
    title: 'Атмосфера вдохновения и уюта',
    description: 'Наше уютное убежище наполнено атмосферой тепла. Здесь вы можете расслабиться, наслаждаясь чашкой кофе и вдохновляясь приятной беседой.'
  },
  {
    id: 3,
    title: 'Индивидуальный подход к каждому гостю',
    description: 'Мы готовим кофе, отражающий ваши предпочтения, создавая уникальные напитки специально для вас. У нас не просто кофе, а персонализированный опыт.'
  },
  {
    id: 4,
    title: 'Профессиональная команда бариста',
    description: 'Наши бариста имеют большой опыт в варке кофе и готовы продемонстрировать вам все свои превосходные таланты в приготовлении кофе.'
  }
];

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#1a120b] overflow-x-hidden">
      <Header />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 px-4 md:px-12">
        <div className="absolute top-0 right-0 w-full h-full pointer-events-none opacity-40">
           {/* Visual background element representing coffee splash */}
           <div className="absolute top-1/4 right-10 w-[600px] h-[600px] bg-[url('https://picsum.photos/seed/splash/800/800')] bg-no-repeat bg-contain transform rotate-12"></div>
        </div>

        <div className="container mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-playfair italic mb-8 leading-tight">
              Открой для себя превосходный вкус <span className="text-[#7cb9b6]">в каждом глотке!</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-400 mb-10 font-light leading-relaxed max-w-lg">
              У нас кофе — не просто напиток, а искусство. Приглашаем вас на уникальное кулинарное путешествие, где каждый глоток — встреча с идеальным вкусом.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-[#7cb9b6] text-black px-10 py-4 rounded-full font-bold uppercase tracking-widest flex items-center space-x-2 hover:bg-[#6aa8a5] transition-all transform hover:scale-105">
                <span>Выбрать кофе</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <div className="flex -space-x-3 items-center">
                {[1,2,3,4].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-[#1a120b]" alt="user" />
                ))}
                <span className="pl-6 text-sm text-gray-400"><span className="text-white font-bold">500+</span> кофеманов с нами</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:flex justify-end items-center relative">
            <img 
              src="https://picsum.photos/seed/hero-coffee/600/800" 
              className="w-[450px] object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.6)] animate-bounce-slow" 
              style={{ animation: 'float 6s ease-in-out infinite' }}
              alt="BODREN Premium Coffee" 
            />
            <style>{`
              @keyframes float {
                0% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
                100% { transform: translateY(0px); }
              }
            `}</style>
          </div>
        </div>
      </section>

      {/* Quick Menu */}
      <section id="menu" className="py-24 px-4 md:px-12 bg-black/20">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
            <div>
              <p className="text-[#7cb9b6] uppercase tracking-[0.3em] text-xs font-bold mb-2">Наш выбор</p>
              <h2 className="text-4xl font-bold">Популярно сейчас</h2>
            </div>
            <a href="#" className="text-[#7cb9b6] font-bold uppercase tracking-widest text-sm flex items-center space-x-2 hover:underline">
              <span>Перейти в меню</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRODUCTS.map(product => (
              <CoffeeCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-24 px-4 md:px-12 relative overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none text-[30rem] font-bold text-white whitespace-nowrap select-none">
          BODREN
        </div>
        
        <div className="container mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 uppercase tracking-tighter">BODREN это</h2>
            <div className="w-24 h-1 bg-[#7cb9b6] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="space-y-16">
              <FeatureItem feature={FEATURES[0]} />
              <FeatureItem feature={FEATURES[1]} />
            </div>

            <div className="flex justify-center order-first lg:order-none">
              <div className="relative">
                <div className="absolute -inset-4 bg-[#7cb9b6]/20 blur-3xl rounded-full"></div>
                <img src="https://picsum.photos/seed/cup-center/500/700" className="w-72 md:w-80 object-contain relative z-10 drop-shadow-2xl" alt="Cup" />
                <button className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 bg-[#7cb9b6] text-black px-12 py-3 rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-[#7cb9b6]/20">
                  Заказать
                </button>
              </div>
            </div>

            <div className="space-y-16">
              <FeatureItem feature={FEATURES[2]} />
              <FeatureItem feature={FEATURES[3]} />
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-24 px-4 md:px-12">
        <div className="container mx-auto">
          <CoffeeQuiz />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-16 px-4 md:px-12 border-t border-white/5">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-2xl font-bold mb-6 tracking-widest">BODREN</h3>
              <p className="text-gray-400 max-w-md leading-relaxed mb-8">
                Мы создаем не просто кофе, а повод для встречи, вдохновения и отдыха. Присоединяйтесь к нашему сообществу любителей настоящего вкуса.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#7cb9b6] hover:text-black transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#7cb9b6] hover:text-black transition-all">
                  <Send className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Навигация</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Главная</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Меню</a></li>
                <li><a href="#" className="hover:text-white transition-colors">О нас</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Доставка</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Контакты</h4>
              <ul className="space-y-4 text-sm text-gray-400">
                <li>ул. Кофейная, 42, Москва</li>
                <li>+7 (999) 123-45-67</li>
                <li>hello@bodren.coffee</li>
                <li className="text-[#7cb9b6] font-semibold">Ежедневно: 08:00 - 22:00</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-[10px] uppercase tracking-[0.2em] text-gray-500">
            <p>© 2024 BODREN COFFEE HOUSE. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
            <div className="flex space-x-8">
              <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
              <a href="#" className="hover:text-white transition-colors">Публичная оферта</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
