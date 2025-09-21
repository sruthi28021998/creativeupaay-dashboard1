import React from 'react'
import { SearchIcon, FilterIcon, CalendarIcon, ArrowDownIcon } from './Icons'

const SearchFilters = () => {
  return (
    <div className="search-filters">
      <div className="search-box">
        <SearchIcon className="search-icon" />
        <input 
          type="text" 
          placeholder="Search for anything..." 
          className="search-input"
        />
      </div>
      
      <button className="filter-button">
        <FilterIcon className="filter-icon" />
        Filter
        <ArrowDownIcon className="filter-icon" />
      </button>
      
      <button className="filter-button">
        <CalendarIcon className="filter-icon" />
        Today
        <ArrowDownIcon className="filter-icon" />
      </button>
    </div>
  )
}

export default SearchFilters
