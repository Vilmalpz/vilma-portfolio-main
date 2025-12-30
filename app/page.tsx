import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center py-10 px-6 font-sans">
      
      {/* 1. Imagem de Perfil */}
      <div className="relative w-40 h-40 mb-6">
        <div className="absolute inset-0 rounded-full border-2 border-green-500/50 blur-sm"></div>
        <img
          src="/vilma02.jpeg" // Substitua pelo caminho da sua imagem
          alt="Profile"
           className="relative rounded-full w-full h-full object-cover border-2 border-[#00FF7F]"
        />
      </div>

      {/* 2. Tags/Valores */}
      <div className="flex gap-4 text-zinc-500 text-sm mb-8">
        <span>Designer</span>
        <span>Estratégia</span>
        <span>Resultados</span>
    
      </div>

      {/* 3. Logo */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold tracking-tighter flex items-center justify-center">
          <span className="text-green-400">{"<"}</span>
          <span>Vilma Lopes</span>
          <span className="text-green-400">{"/>"}</span>
        </h1>
        <p className="text-xl tracking-[0.2em] font-light text-zinc-300">Desenvolvedora Web</p>
      </div>

      {/* 4. Cards de Links */}
      <div className="w-full max-w-md space-y-4">
        
        {/* Card WhatsApp */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl text-center">
          <p className="text-zinc-300 mb-6 text-lg">
            Inicie seu site estratégico agora!
          </p>
          <Link 
            href="https://wa.me/+5571996965154" 
            className="block w-full bg-[#26ba4e] hover:bg-[#00e672] text-white font-bold py-4 rounded-xl transition-all"
          >
            Aperte Aqui
          </Link>
        </div>

        {/* Card Portfólio */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-2xl text-center">
          <p className="text-zinc-300 mb-6 text-lg">
            Conheça meu Portfólio
          </p>
          <Link 
            href="https://wa.me/+5571996965154" 
            className="block w-full bg-[#26ba4e] hover:bg-[#00e672] text-white font-bold py-4 rounded-xl transition-all"
          >
            Visitar
          </Link>
        </div>

      </div>

      {/* 5. Footer */}
      <footer className="mt-auto pt-10 text-zinc-500 text-xs text-center">
        © 2025 Vilma Lopes – Desenvolvedora Web
      </footer>
    </div>
  );
}