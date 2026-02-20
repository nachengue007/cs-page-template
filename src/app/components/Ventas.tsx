export function Ventas(){
    const DESCRIPTION_SALES = process.env.NEXT_PUBLIC_DESCRIPTION_SALES;
    const NUMBER_WPP = process.env.NEXT_PUBLIC_NUMBER_WPP;

    return <>
      <div className="md:p-16 text-center outline outline-letra rounded-2xl bg-fondoclaro">
        <h2 className="md:text-sm pb-4 w-128">
          {DESCRIPTION_SALES}
        </h2>
        {NUMBER_WPP && <a 
          href={`https://wa.me/${NUMBER_WPP}?text=Hola!%20Estoy%20interesad@%20en%20comprar%20un%20vip%20para%20el%20publico`}
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer pt-3 pb-3 pl-4 pr-4 bg-letra text-fondo rounded-xl inline-block"
        >
          Whatsapp
        </a>}
      </div>
    </>
}