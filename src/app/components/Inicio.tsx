import Image from 'next/image';
import logo from '../../assets/logo-comunidad.png';

export function Inicio({COMMUNITY_NAME}: {COMMUNITY_NAME: string}){
  const GAME_LIST = process.env.NEXT_PUBLIC_GAME_LIST ?? "Games not read";
  const COMMUNITY_DESCRIPTION = process.env.NEXT_PUBLIC_COMMUNITY_DESCRIPTION ?? "Games not read";
  
  return <div className="md:p-16 text-center outline outline-letra rounded-2xl bg-fondoclaro">
    <Image src={logo} alt="Los Pibes Del Mix" className="w-40 md:w-64 pt-4 mx-auto rounded-xl"/>
    <br />
    <h1 className="text-2xl text-letra text-shadow-lg text-shadow-letra">¡Bienvenido a {COMMUNITY_NAME}!</h1>
    <h2 className="md:text-sm pt-2 pb-2 w-full max-w-[500px] mx-auto">{COMMUNITY_DESCRIPTION}</h2>
    {GAME_LIST && <h3 className='md:text-sm pb-4 w-full max-w-[500px] mx-auto'>Aqui encontraras {GAME_LIST}</h3>}
    <button 
      onClick={() => {window.location.hash = 'servidores'}}
      className="cursor-pointer pt-3 pb-3 pl-4 pr-4 bg-letra text-fondo rounded-xl"
    >
      Ver servidores
    </button>
    <div className='pb-4' />
  </div>
}