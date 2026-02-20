'use client'

import './globals.css';
import { useEffect, useState } from 'react';
import { Inicio } from './components/Inicio';
import { Servidores } from './components/Servidores';
import { Ventas } from './components/Ventas';
import { Redes } from './components/Redes';
import { Toaster } from 'react-hot-toast';

import { AiFillHome, AiFillDatabase, AiFillShopping, AiFillHeart } from "react-icons/ai";

type secciones = 'inicio' | 'servidores' | 'ventas' | 'redes';

function Home() {
  const [seccion, setSeccion] = useState('inicio');

  const COMMUNITY_NAME = process.env.NEXT_PUBLIC_COMMUNITY_NAME ?? "Community not read";
  const ENABLE_SALES = process.env.NEXT_PUBLIC_ENABLE_SALES === "true";
  const ENABLE_SOCIAL = process.env.NEXT_PUBLIC_ENABLE_SOCIAL === "true";

  const seccionesComponentes = {
    'inicio': (<Inicio COMMUNITY_NAME={COMMUNITY_NAME} />),
    'servidores': (<Servidores />),
    'ventas': (<Ventas />),
    'redes': (<Redes />)
  }

  const seccionesPermitidas = ['inicio', 'servidores']

  if (ENABLE_SALES) { seccionesPermitidas.push('ventas'); }
  if (ENABLE_SOCIAL) { seccionesPermitidas.push('redes'); }

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && seccionesPermitidas.includes(hash)) {
      setSeccion(hash as secciones);
    }

    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && seccionesPermitidas.includes(hash)) {
        setSeccion(hash as secciones);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderButton = (nombreSeccion: secciones, titulo: string, Icon: React.ElementType) => {
    return <button
      onClick={() => {window.location.hash = nombreSeccion; setSeccion(nombreSeccion);}}
      className="
        cursor-pointer
        px-3 py-2
        text-white bg-fondoclaro
        hover:text-fondo hover:bg-letra
        rounded-lg
        transition duration-100
        flex items-center gap-2
        flex-shrink-0
      "
    >
      <Icon /> 
      <span>
        {titulo}
      </span>
    </button>
  }

  return (
    <div className="fondo-container flex items-center justify-center min-h-screen relative">
      <div
        className="fixed inset-0 w-full h-screen bg-cover bg-center bg-no-repeat transition-opacity duration-500 z-[-1]"
        style={{
          backgroundImage: `url(/dust2.webp)`,
        }}
      />

      <header
        className="
          fixed top-0 w-full
          py-2 px-3 md:py-3 md:px-6
          flex items-center justify-center
          border-b-2 border-[var(--color-accent)]
          bg-fondoclaro
          text-letra
          z-[1000]
        "
      >
        <h1 className="hidden lg:block absolute left-6 text-xl font-bold text-shadow-lg text-shadow-letra">
          {COMMUNITY_NAME}
        </h1>
      
        <div
          className="
            flex gap-2
            overflow-x-auto md:overflow-visible
            whitespace-nowrap
            max-w-full
          "
        >
          {renderButton('inicio', 'Inicio', AiFillHome)}
          {renderButton('servidores', 'Servidores', AiFillDatabase)}
          {ENABLE_SALES && renderButton('ventas', 'Ventas', AiFillShopping)}
          {ENABLE_SOCIAL && renderButton('redes', 'Redes', AiFillHeart)}
        </div>
      </header>
      
      <main>
        {seccionesComponentes[seccion as secciones]}
        <div><Toaster position="bottom-center" reverseOrder={false}/></div>
      </main>
    </div>
  )
}

export default Home;
