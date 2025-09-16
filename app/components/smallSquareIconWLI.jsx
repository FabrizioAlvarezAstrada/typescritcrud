"useclient";
import Image from "next/image";

//With Local Image
export default function smallSquareIcon(name, image) {
    return (<section id="small-square-icon" className="group relative overflow-visible rounded-3xl bg-blue-900 w-15 h-15 text-center duration-150 hover:bg-blue-950 hover:w-17 hover:h-17">
        <Image src={image} alt={name} width={15} height={15} className="z-50 rounded-3xl w-full h-full absolute"/>
        <p id="description-tray" className="z-40 rounded-3xl bg-blue-500 w-full h-full absolute group-hover:w-50 left-0 duration-150 inline-block align-middle">{name}</p>
    </section>)
}