import React, { useState } from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";

//create your first component
const Home = () => {
	const { inputValue,setInputV} = useState("");
	const { todos, setTodos} = useState([]);
	// [tarea, setTarea] = useState("");
	// [tareas, setTareas] = useState([]);

	//const agregarTarea = (e) => {
        //console.log(e);
    //    setInputValue(e.target.value);
    //    if (e.keyCode ==13){
    //        setTodos([...todos, inputValue])
    //    }
    //}

	return (
		<div className="container">
			<h1> My Todos list </h1>
            <ul>
				<li><input  type="text"  placeholder="what do you need to do"></input></li>
				
				
				<li>Walk the dog <i className="fas fa-trash-alt"></i> </li>
				<li>pay taxes <i className="fas fa-trash-alt"></i> </li>
				<li>Go vacation <i className="fas fa-trash-alt"></i>  </li>
			</ul>
			<div>23 Tasks</div>
		</div>
	);
};

export default Home;