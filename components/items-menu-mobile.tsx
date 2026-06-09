import { Menu } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import Link from "next/link";

const ItemsMenuMobile = () => {
    return (
        <Popover>
            <PopoverTrigger>
                <Menu />
            </PopoverTrigger>
            <PopoverContent>
                <Link href="/category/plomeria" className="block">Plomería</Link>
                <Link href="/category/electricidad" className="block">Electricidad</Link>
                <Link href="/category/limpieza" className="block">Limpieza</Link>
                <Link href="/category/jardineria" className="block">Jardinería</Link>
                <Link href="/category/aires-acondicionados" className="block">Aires acondicionados</Link>
            </PopoverContent>
        </Popover>
    );
}
export default ItemsMenuMobile;