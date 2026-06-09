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
            <div className="h-[350px] bg-cover lg:h-[600px] bg-[url('/slider-image.jpg')] bg-center mt-5" />
        </>
    );
}

export default BannerProduct;