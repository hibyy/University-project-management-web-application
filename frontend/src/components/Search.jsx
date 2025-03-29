import './Search.css'
import {SearchIcon,PlusIcon,FilterIcon} from '../icons/projectIcons';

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