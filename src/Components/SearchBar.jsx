import React from 'react'

export const SearchBar = ({search, setSearch}) => {
  return (
    <input
    className='serch-input'
      type="text"
      placeholder="Search Products ..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  )
}
