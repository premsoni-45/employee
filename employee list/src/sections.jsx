import './sections.css'
import SearchIcon from './SearchIcon'
import { useState } from 'react'




function Section({searchitem, setsearchitem}) {

    const[searchitem, setsearchitem] = useState("");

    



        return (
            <section className="employee-table">
                <div className="main-container">
                    <div className="table-searchbar">
                     <form className="search-box" role="search" onSubmit={(event) => event.preventDefault()}>
                       <input type="search" aria-label="Search employees" placeholder="Search employees..." />
                       <button className="search-button" type="submit" aria-label="Search" value={searchitem} onChange={(e)=> setsearchitem(e.target.value)}>
                       <SearchIcon />
                       </button>
                     </form>
                    </div>
                    <div className="table-filter">
                        <button className="filter-button">New Employee</button>
                        <button className="filter-button">Pending</button>
                        <button className="filter-button">Approved</button>
                        <button className="filter-button">Rejected</button>
                        <select>
                            <option value="">Sort by</option>
                            <option value="name">Name</option>
                            <option value="date">Date</option>
                        </select>
                    </div>
                </div>
            </section>
        )     
}

 export default Section