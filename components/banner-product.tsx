import Link from "next/link";
import { buttonVariants } from "./ui/button";

const BannerProduct = () => {
    return (
        <>
            <div className="mt-4 text-center">
                <p>Servicios profesionales para tu hogar</p>
                <h4 className="mt-2 text-5xl font-extrabold uppercase">ServiHome</h4>
                <p className="my-2 text-lg">Calidad y confianza en cada servicio</p>
                <Link href="/shop" className={buttonVariants()}>Ver servicios</Link>
            </div>
            <img src="/slider-image.jpg" alt="Banner ServiHome" className="w-full h-[350px] lg:h-[600px] object-cover mt-5 rounded-lg" />
        </>
    );
}

export default BannerProduct;