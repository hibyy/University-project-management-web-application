import './Search.css'
function SearchIcon(){
    return(
<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><g><path d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"></path></g></svg>

    );
}
function PlusIcon(){
    return(
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1 7H13M7 13V1" stroke="#EFEFEF" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

    );
}
function FilterIcon(){
  return(<svg width="19" height="17" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.75 3H17.5M7.75 3C7.75 3.39782 7.59196 3.77936 7.31066 4.06066C7.02936 4.34196 6.64782 4.5 6.25 4.5C5.85218 4.5 5.47064 4.34196 5.18934 4.06066C4.90804 3.77936 4.75 3.39782 4.75 3M7.75 3C7.75 2.60218 7.59196 2.22064 7.31066 1.93934C7.02936 1.65804 6.64782 1.5 6.25 1.5C5.85218 1.5 5.47064 1.65804 5.18934 1.93934C4.90804 2.22064 4.75 2.60218 4.75 3M4.75 3H1M7.75 15H17.5M7.75 15C7.75 15.3978 7.59196 15.7794 7.31066 16.0607C7.02936 16.342 6.64782 16.5 6.25 16.5C5.85218 16.5 5.47064 16.342 5.18934 16.0607C4.90804 15.7794 4.75 15.3978 4.75 15M7.75 15C7.75 14.6022 7.59196 14.2206 7.31066 13.9393C7.02936 13.658 6.64782 13.5 6.25 13.5C5.85218 13.5 5.47064 13.658 5.18934 13.9393C4.90804 14.2206 4.75 14.6022 4.75 15M4.75 15H1M13.75 9H17.5M13.75 9C13.75 9.39782 13.592 9.77936 13.3107 10.0607C13.0294 10.342 12.6478 10.5 12.25 10.5C11.8522 10.5 11.4706 10.342 11.1893 10.0607C10.908 9.77936 10.75 9.39782 10.75 9M13.75 9C13.75 8.60218 13.592 8.22064 13.3107 7.93934C13.0294 7.65804 12.6478 7.5 12.25 7.5C11.8522 7.5 11.4706 7.65804 11.1893 7.93934C10.908 8.22064 10.75 8.60218 10.75 9M10.75 9H1" stroke="#FF6000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    );
}
export default function Search({page,setAddcompanypage,setShowFilter}){
  function handleAddCompanyCLick(){
    setAddcompanypage(true);
  }
  function handleFiltreClick(){
    setShowFilter(true);
  }
    const condition=(page!=="Accounts");
    return(
       <>
       { condition ?  
       <div className="searchsection">
        <div class="search">
            <SearchIcon/>
            <input placeholder="Search a project" type="text" class="input"/>
</div>
<div className="filter">
    <button onClick={handleFiltreClick}>Filter<FilterIcon/></button>        
</div>
       </div> : 
        <div className="searchsection">
          <div class="searchacc">
            <SearchIcon/>
            <input placeholder="Search a project" type="text" class="input"/>
          </div>
          <div className="filteracc">
            <button onClick={handleFiltreClick}>Filter<FilterIcon/></button>
          </div>
          <div className="addcompanyacc">
            <button onClick={handleAddCompanyCLick}><PlusIcon/>Add Company Account</button>
          </div>
        </div>
        }
</>
       

    );
}