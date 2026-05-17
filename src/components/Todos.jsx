import React, { useState, useRef } from "react";
import {connect} from "react-redux";
import {addTodos,
  removeTodos,
  updateTodos,
  completeTodos} from "./../redux/reducer";
import { reducer } from "../redux/reducer";
import {GoPlus} from "react-icons/go";
const mapStateToProps = (state) => {
    return {
        todos: state,
    }
}
const mapDispatchToProps = (dispatch) => {
    return {
        addTodo: (obj) => dispatch(addTodos(obj)),
        removeTodo: (id) => dispatch(removeTodos(id)),
        updateTodo:(obj)=>dispatch(updateTodos(obj)),
        completeTodo: (id) => dispatch (completeTodos(id)),
    };
};
const Todos = (props) => {
    const [todo, setTodo] = useState("");

    const handleChange = (e) => {
        setTodo(e.target.value);
    };
    const add = () => {
        if (todo === "") {
        alert("Input is Empty");
        } else {
        props.addTodo({
            id: Math.floor(Math.random() * 1000),
            item: todo,
            completed: false,
        });
        setTodo("");
        }
    };
    //console.log("props from store", props);
    return (
        <div className="addTodos">
            <input 
                type="text" 
                onChange={(e) => handleChange(e)}
                className="todo-input" 
                value={todo}
            />

            <button 
                className="add-btn"
                onClick={() => add()}
            >
                <GoPlus />
            </button>
            <br />
        </div>
    );
};

export default connect (mapStateToProps, mapDispatchToProps)(Todos);

