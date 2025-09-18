import { useState} from "react"

const Todolist = () => {
    const [tareas, setTareas] = useState([]);
    const [tarea, setTarea] = useState("");

    const agregarTarea = (e) => {
        //console.log(e);
        setTarea(e.target.value);
        if (e.keyCode == 13){
            setTareas([...tareas, tarea]);
            setTarea("");
        }
    }
const eliminirTarea = (id) => {
    console.log("ID de la tarea" + id);
    tareas.splice(id, 1);
    setTareas([...tareas]);
}

const toggleBotonCerrar = (e) => {
    if (e.target.childNodes.length > 1){
        const botonCerrar =e.target.childNodes[2];
        if (botonCerrar.className.includes("d-none")) {
            botonCerrar.classList.remove("d-none");
        } else {
            botonCerrar.classList.add("d-none");
        }
    }
}



    return (
        <>
        <div className="container my-5"> 
            <div className="row">
               <div className="col-md-4">
                  <h1>TodoList</h1>
                  <input type="text" className="form-control mb-3" value={tarea} onChange={(e) => {agregarTarea(e)}} onKeyDown={(e) => {agregarTarea(e)}}/>
                 {tareas.length == 0 ? <div className="alert alert-danger" role="alert">No tiene tareas pendientes! </div>:<ul className="list-group">
                    {
                    tareas.map((item, index) => (
                         <li key={index} className="list-group-item" onMouseOver={(e) => {toggleBotonCerrar(e)} } >
                            <div  className="container my-5">
                            {item} <button type="button" className="btn-close d-none" aria-label="Close" onClick={() => {eliminirTarea(index)}}></button>
                            </div>
                            </li>
                    ))
                    }
              </ul>}
            </div>
            </div>
        </div>
        </>
    )
}
export default Todolist