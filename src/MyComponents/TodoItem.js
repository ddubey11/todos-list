import React, { useEffect } from 'react';
import './App.css';

export const TodoItem = ( { serial, todo, onDelete, onToggle, onScheduleChange } ) => {
    useEffect( () => {
        if ( !todo.dateTime || todo.completed ) return;

        const todoTime = new Date( todo.dateTime ).getTime();
        const now = new Date().getTime();
        const timeUntilNotification = todoTime - now - 5 * 60 * 1000;

        if ( timeUntilNotification > 0 ) {
            const timer = setTimeout( () => {
                if ( Notification.permission === 'granted' ) {
                    new Notification( `Reminder: ${todo.title}`, {
                        body: `Scheduled for ${new Date( todo.dateTime ).toLocaleString()}`,
                    } );
                }
            }, timeUntilNotification );

            return () => clearTimeout( timer );
        }
    }, [ todo ] );

    return (
        <div className={`todo-item ${todo.completed ? 'faded' : ''}`}>
            <div className="d-flex align-items-center">
                <input
                    type="checkbox"
                    className="form-check-input me-2"
                    checked={todo.completed}
                    onChange={() => onToggle( todo )}
                />
                <div>
                    <h5 className="mb-1">
                        {serial}. {todo.title}
                    </h5>
                    <p className="mb-0 text-muted">{todo.desc}</p>

                    {/* <div className="mb-2">
                        <label htmlFor={`schedule-${serial}`} className="form-label">Schedule Date & Time</label>
                        <input
                            type="datetime-local"
                            id={`schedule-${serial}`}
                            className="form-control"
                            value={todo.dateTime || ''}
                            onChange={( e ) => onScheduleChange( todo, e.target.value )}
                            disabled={todo.completed}
                        />
                    </div> */} {/* this is the option which will create each todo item with editable time option if there are any change in plan for the day.*/}

                    {todo.dateTime && (
                        <small className="text-info">
                            Scheduled: {new Date( todo.dateTime ).toLocaleString()}
                        </small>
                    )}
                </div>
            </div>
            <button
                className="btn-delete"
                onClick={() => onDelete( todo )}
                disabled={todo.completed}
                title={todo.completed ? "Cannot delete a completed task" : "Delete this task"}
            >
                Delete
            </button>
        </div>
    );
};