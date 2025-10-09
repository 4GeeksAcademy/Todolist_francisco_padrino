import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';
import Todolist from './components/Todolist';
import TodolistFetch from './components/TodolistFetch';

ReactDOM.createRoot(document.getElementById('root')).render(
  <TodolistFetch />
)
