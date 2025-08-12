
import React, { useState, useRef, useEffect } from "react";

export const AddTodo = ( { addTodo } ) => {
    const [ title, setTitle ] = useState( "" );
    const [ desc, setDesc ] = useState( "" );
    const [ dateTime, setDateTime ] = useState( "" );
    const titleInputRef = useRef( null );

    const submit = ( e ) => {
        e.preventDefault();
        if ( !title || !desc ) {
            alert( "Title and Description should not be blank." );
            return;
        }

        addTodo( title, desc, dateTime );
        setTitle( "" );
        setDesc( "" );
        setDateTime( "" );
        titleInputRef.current.focus();
    };

    useEffect( () => {
        titleInputRef.current.focus();
    }, [] );

    return (
        <div className="container">
            <form className="todo-form" onSubmit={submit}>
                <h2>Add Todo for the Day</h2>

                <input
                    ref={titleInputRef}
                    type="text"
                    value={title}
                    onChange={( e ) => setTitle( e.target.value )}
                    placeholder="Todo Title"
                />

                <input
                    type="text"
                    value={desc}
                    onChange={( e ) => setDesc( e.target.value )}
                    placeholder="Todo Description"
                />

                <div className="datetime-group">
                    <label htmlFor="dateTime">Schedule Date & Time</label>
                    <input
                        type="datetime-local"
                        value={dateTime}
                        onChange={( e ) => setDateTime( e.target.value )}
                        id="dateTime"
                    />
                </div>

                <button type="submit">Add Todo</button>
            </form>
        </div>
    );
};
