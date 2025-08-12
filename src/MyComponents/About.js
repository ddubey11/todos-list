import React from 'react';

export const About = () => {
    return (
        <div className="container" style={{ padding: '20px', lineHeight: '1.6' }}>
            <h2>📝 About This Todo App</h2>
            <p>
                Welcome to the Todo App — a simple yet efficient tool designed to help users manage their daily tasks with ease.
                This application showcases the power of component-based architecture and dynamic routing in modern web development.
            </p>
            <p>
                The core functionality revolves around creating, viewing, and deleting tasks. Users can enter a task title and description, submit it, and instantly see it added to their list.
                The app ensures a smooth user experience by automatically focusing the cursor on the title field when the page loads, and again after each submission — making rapid task entry seamless.
            </p>
            <p>
                Each todo item is displayed with clarity, and users can remove tasks individually with a single click. The app maintains a clean interface, making it easy to stay organized without distractions.
                Behind the scenes, React’s state management handles updates efficiently, ensuring the UI reflects changes instantly.
            </p>
            <p>
                Routing is allowing users to navigate between the main task list and the About page without reloading the browser.
                This demonstrates how single-page applications (SPAs) can deliver fast, responsive experiences.
            </p>
            <p>
                The app is lightweight, intuitive, and ideal for learning or demonstrating basic React concepts.
                Future enhancements could include persistent storage using localStorage, keyboard shortcuts for faster input, or even integration with external APIs for syncing tasks across devices.
            </p>
            <p>
                Whether you're a developer exploring React or a user looking for a minimalist task manager, this Todo App offers a solid foundation with room to grow.
            </p>
        </div>
    );
};
