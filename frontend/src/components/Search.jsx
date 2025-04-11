import './Search.css';
import { SearchIcon, PlusIcon, FilterIcon } from '../icons/projectIcons';
import { useState, useEffect } from "react";


export default function Search({ page, setAddcompanypage, setShowFilter, setSearchTitle, searchTitle }) {
  const [inputValue, setInputValue] = useState(searchTitle || "");

  useEffect(() => {
    setInputValue(searchTitle);
  }, [searchTitle]);

  function handleAddCompanyClick() {
    setAddcompanypage && setAddcompanypage(true);
  }

  function handleFilterClick() {
    setShowFilter && setShowFilter(true);
  }

  function handleSearchChange(event) {
    setInputValue(event.target.value);
  }

  function handleSearchSubmit() {
    setSearchTitle(inputValue.trim());
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      handleSearchSubmit();
    }
  }

  return (
    <>
      {page !== "Accounts" ? (
        <div className="searchsection">
          <div className="search">
            <SearchIcon onClick={handleSearchSubmit} />
            <input
              placeholder="Search a project"
              type="text"
              className="input"
              value={inputValue}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="filter">
            <button onClick={handleFilterClick}>
              Filter
              <FilterIcon />
            </button>
          </div>
        </div>
      ) : (
        <div className="searchsection">
          <div className="searchacc">
            <SearchIcon onClick={handleSearchSubmit} />
            <input
              placeholder="Search a project"
              type="text"
              className="input"
              value={inputValue}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
            />
          </div>
          <div className="filteracc">
            <button onClick={handleFilterClick}>
              Filter
              <FilterIcon />
            </button>
          </div>
          <div className="addcompanyacc">
            <button onClick={handleAddCompanyClick}>
              <PlusIcon />
              Add Company Account
            </button>
          </div>
        </div>
      )}
    </>
  );
}