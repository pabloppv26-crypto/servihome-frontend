"use client"
import { useRouter } from "next/navigation";
import { Carousel, CarouselContent, CarouselItem } from "./ui/carousel";
import { Card, CardContent } from "./ui/card";
import Autoplay from 'embla-carousel-autoplay'

export const dataCarouselTop = [
    {
        id: 1,
        title: "Servicios profesionales garantizados",
        description: "Todos nuestros servicios cuentan con garantía de satisfacción. Si no quedas satisfecho, lo resolvemos.",
        link: "#"
    },
    {
        id: 2,
        title: "Primer servicio con 20% de descuento",
        description: "Agenda tu primer servicio y obtén un 20% de descuento. Usa el código SERVIHOME20.",
        link: "#",
    },
    {
        id: 3,
        title: "Atención rápida y confiable",
        description: "Contamos con técnicos certificados disponibles para atenderte en Tuxtla Gutiérrez y municipios cercanos.",
        link: "#",
    },
    {
        id: 4,
        title: "Agenda tu servicio hoy",
        description: "Plomería, electricidad, limpieza, jardinería y aires acondicionados a un solo click.",
        link: "/shop",
    },
]

const CarouselTextBanner = () => {
    const router = useRouter()

    return (
        <div className="bg-gray-200 dark:bg-primary">
            <Carousel className="w-full max-w-4xl mx-auto"
                plugins={[
                    Autoplay({
                        delay: 2500
                    })
                ]}
            >
                <CarouselContent>
                    {dataCarouselTop.map(({ id, title, link, description }) => (
                        <CarouselItem key={id} onClick={() => router.push(link)} className="cursor-pointer">
                            <div>
                                <Card className="shadow-none border-none bg-transparent">
                                    <CardContent className="flex flex-col justify-center p-2 items-center text-center">
                                        <p className="sm:text-lg text-wrap dark:text-secondary">{title}</p>
                                        <p className="text-xs sm:text-sm text-wrap dark:text-secondary">{description}</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </div>
    );
}

export default CarouselTextBanner;