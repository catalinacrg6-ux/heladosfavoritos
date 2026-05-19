import { Link, Outlet } from "react-router-dom";

function App () {
   

  return (
    <>  
    
     <h1>Helados Favoritos  </h1>

  <nav>
    <Link to= '1'>iceChoco</Link>
    <Link to= '2'>iceVanila</Link>
    <Link to= '3'>iceFresa</Link>
   </nav>
  
  <Outlet />
    </>
    )
  }  

export default App;
