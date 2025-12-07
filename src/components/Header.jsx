import menu from '../../public/menu2.svg'
import close from '../../public/close2.svg'
import vr from '../../public/vr2.svg'

function Header()
{
  return(
 
<nav className='header h-14 m-0 p-0'>
  <input type='checkbox' id='active-bar'/>
  <img className='logo w-16 h-14' src={vr}/>
  <label htmlFor="active-bar" className='menu'><img src={menu}/></label>
  <div className='bar'>

      <label htmlFor="active-bar" className='close'><img src={close}/></label>
  <a href='#' className='home'>Home</a>
  <a href='#'>Products</a>
  <a href='#'>About us</a>
  <a href='#'>Login</a>
  </div>
    
  
  

   
</nav>
 


  )
}

export default Header;