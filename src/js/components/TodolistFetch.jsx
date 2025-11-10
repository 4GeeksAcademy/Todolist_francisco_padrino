import { useEffect, useState} from "react"

const TodolistFetch = () => {
    const [tareas, setTareas] = useState([]);
    const [tarea, setTarea] = useState("");
    // definir el usuario siempre ante , porque se borra en la api
    useEffect(() => {
            fetch("https://playground.4geeks.com/todo/users/FranciscoPadrino",{
                method:"POST",
                headers:{'content-Type': 'application/json'},
            })
            .then(response => response.json())
            .then(data => {
                console.log("Se agregó el usuario correctamente",data)
            })
    },[])
    // cada vez que se monta  en mi app
    useEffect(() => {
            fetch("https://playground.4geeks.com/todo/users/FranciscoPadrino")
            .then(response => response.json())
            .then (data => {
                //console.log(data.todos);
                setTareas(data.todos);
            })
    },[])
    const listarTareas = () => {
        fetch("https://playground.4geeks.com/todo/users/FranciscoPadrino")
            .then(response => response.json())
            .then (data => {
                console.log(data.todos);
                setTareas(data.todos);
            })
    }
    const agregarTarea = (e) => {
        //console.log(e);
        setTarea(e.target.value);
        if (e.keyCode == 13){
            //const nuevaTarea ={id:generarId(), nombre:tarea};
            //setTareas([...tareas, nuevaTarea]);
            // limpio el campo Agregar Tarea
            const task = {"label":tarea,"is_done":false};
            fetch("https://playground.4geeks.com/todo/todos/FranciscoPadrino",{
                method:"POST",
                headers:{'content-Type': 'application/json'},
                body:JSON.stringify(task)
            })
            .then(response => response.json())
            .then(data => {
                console.log("Se agregó la tarea correctamente")
                setTarea("");
                listarTareas();
            })
        }
    }
const eliminirTarea = (id) => {
    //const tareasActualizadas = tareas.filter(item => item.id !=id);
    //setTareas(tareasActualizadas);
    fetch("https://playground.4geeks.com/todo/todos/"+id,{
                method:"DELETE",
                headers:{'content-Type': 'application/json'},
            })
            .then(response => {
                if (response.ok){
                    console.log("Se ha eliminado la tarea"+ id);
                listarTareas();
                }
            })
}

const toggleBotonCerrar = (e) => {
    if (e.target.childNodes.length > 1){
        console.log(e.target.childNodes);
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
                    tareas.map((item) => (
                         <li key={item.id} className="list-group-item" onMouseOver={(e) => {toggleBotonCerrar(e)}} >{item.label} <button type="button" className="btn-close d-none" aria-label="Close" onClick={() => {eliminirTarea(item.id)}}></button>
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
export default TodolistFetch