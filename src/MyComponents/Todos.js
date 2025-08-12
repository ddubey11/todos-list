import React from 'react';
import { TodoItem } from './TodoItem';

export const Todos = ( props ) => {
    return (
        <div className='container'>
            <h3 className='my-2'>Todos List</h3>
            {props.todos.length === 0 ? (
                <p>No todos to display</p>
            ) : (
                props.todos.map( ( todo, index ) => (
                    <TodoItem
                        key={todo.sno}
                        serial={index + 1}
                        todo={todo}
                        onDelete={props.onDelete}
                        onToggle={props.onToggle}
                        onScheduleChange={props.onScheduleChange} // ✅ Added this line
                    />
                ) )
            )}
        </div>
    );
};
