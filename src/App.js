import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from "./MyComponents/Todos";
import { Footer } from "./MyComponents/Footer";
import { AddTodo } from './MyComponents/AddTodo';
import { About } from './MyComponents/About';
import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App() {

  const initTodo = localStorage.getItem( "todos" )
    ? JSON.parse( localStorage.getItem( "todos" ) )
    : [];

  const [ todos, setTodos ] = useState( initTodo );

  useEffect( () => {
    localStorage.setItem( "todos", JSON.stringify( todos ) );
  }, [ todos ] );

  // task is within 5 minutes
  useEffect( () => {
    const interval = setInterval( () => {
      const now = new Date();

      setTodos( prevTodos =>
        prevTodos.map( todo => {
          const scheduled = new Date( todo.dateTime );
          const diff = ( scheduled - now ) / 1000; // seconds

          if ( diff <= 300 && diff > 0 && !todo.alerted ) {
            alert( `⏰ Reminder: "${todo.title}" is scheduled in less than 5 minutes!` );
            return { ...todo, alerted: true };
          }

          return todo;
        } )
      );
    }, 60000 ); // check every minute

    return () => clearInterval( interval );
  }, [] );

  const onDelete = ( todo ) => {
    setTodos( todos.filter( ( e ) => e !== todo ) );
  };

  const onToggle = ( todo ) => {
    const updatedTodos = todos.map( ( t ) =>
      t.sno === todo.sno ? { ...t, completed: !t.completed } : t
    );
    setTodos( updatedTodos );
  };

  const addTodo = ( title, desc, dateTime ) => {
    const sno = todos.length > 0 ? todos[ todos.length - 1 ].sno + 1 : 1;
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
      dateTime: dateTime,
      completed: false,
      alerted: false, // used for alert tracking
    };
    setTodos( [ ...todos, myTodo ] );
  };

  const handleScheduleChange = ( todo, newDateTime ) => {
    const updatedTodos = todos.map( ( t ) =>
      t.sno === todo.sno ? { ...t, dateTime: newDateTime, alerted: false } : t
    );
    setTodos( updatedTodos );
  };

  return (
    <div className="app-wrapper">
      <Router>
        <Header title="My Todos List" searchBar={false} />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <AddTodo addTodo={addTodo} />
                <Todos
                  todos={todos}
                  onDelete={onDelete}
                  onToggle={onToggle}
                  onScheduleChange={handleScheduleChange}
                />
              </>
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}
export default App;