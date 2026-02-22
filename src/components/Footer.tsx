import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
                <p>&copy; 2026 音樂教室. All rights reserved.</p>
                <div className="mt-2">
                    <span className="mx-2">Email: contact@example.com</span>
                    <span className="mx-2">Phone: (123) 456-7890</span>
                </div>
            </div>
        </footer>
    ); // Fix: Added missing closing brace and parenthesis for the return statement
};

export default Footer;
