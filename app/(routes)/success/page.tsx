"use client"
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";

const PageSuccess = () => {
    const router = useRouter()
    return (
        <div className="max-w-5xl p-4 mx-auto sm:py-16 sm:px-24">
            <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <div className="flex justify-center md:min-w-[400px]">
                    <Image src="/success.jpg" alt="Success" width={250} height={500} className="rounded-lg" />
                </div>
                <div>
                    <h1 className="text-3xl">¡Gracias por agendar tu servicio!</h1>
                    <p className="my-3">En breve, nuestro equipo se pondrá en contacto contigo para confirmar los detalles de tu servicio y coordinar la fecha y hora más conveniente para ti.</p>
                    <p className="my-3">Gracias por confiar en ServiHome para el cuidado de tu hogar. ¡Estamos comprometidos a brindarte el mejor servicio!</p>
                    <p className="my-3">¡Hasta pronto!</p>
                    <Button onClick={() => router.push("/")}>Volver al inicio</Button>
                </div>
            </div>
        </div>
    );
}

export default PageSuccess;