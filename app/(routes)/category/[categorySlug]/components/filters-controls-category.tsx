type FiltersControlsCategoryProps = {
    setFilterMunicipality: (municipality: string) => void
}

const FiltersControlsCategory = (props: FiltersControlsCategoryProps) => {
    const { setFilterMunicipality } = props
    return (
        <div className="sm:w-[350px] sm:mt-5 p-6">
            <div>
                <h3 className="mb-3 font-bold">Filtrar por municipio</h3>
                <select 
                    onChange={(e) => setFilterMunicipality(e.target.value)}
                    className="w-full p-2 border rounded-md"
                >
                    <option value="">Todos los municipios</option>
                    <option value="Tuxtla Gutiérrez">Tuxtla Gutiérrez</option>
                </select>
            </div>
        </div>
    );
}

export default FiltersControlsCategory;