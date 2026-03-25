import React from 'react'

export const CategoryFilter = ({ categories, categorySelected, setCategorySelected }) => {
    return (
        <select
            className='select-categories'
            value={categorySelected}
            onChange={(e) => setCategorySelected(e.target.value)}
        >
            {categories.map(cat => (
                <option key={cat} value={cat}>
                    {cat}
                </option>
            ))}
        </select>
    )
}
