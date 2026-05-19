import { useParams } from "react-router-dom";
import helados  from "../Helados.js";
function Card() {
    
    const { personId } = useParams();
    const heladoIdNumber = Number(personId);
    const heladoEncontrado = helados.find(helado => helado.id === heladoIdNumber);
    return (
        <>  
        
        <h2> {heladoEncontrado.nombre} </h2>
        <img src = {heladoEncontrado.imagen} alt = {heladoEncontrado.nombre} />
        </>
    )
}
export default Card;