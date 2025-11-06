import React from 'react'
import { useTheme } from './ThemeContext'

function ThemeToggleButton() {

    const { theme, toggleTheme } = useTheme();
    return (
        <button onClick={toggleTheme} className='px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-300 transition shadow cursor-pointer'>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
    )
}

export default ThemeToggleButton