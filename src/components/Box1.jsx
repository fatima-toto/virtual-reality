import vr from '../../public/img6.jpg'

function Box1(){
  return(
<div className="box h-screen    mt-16 text-center  ">
<div className="slider  " style={{'--num':8}}>
  <div className="item    " style={{'--pos':1}}>3D Environment
  </div>
  <div className="item   " style={{'--pos':2}}> </div>
  <div className="item   " style={{'--pos':3}}> </div>
  <div className="item  " style={{'--pos':4}}> </div>
  <div className="item  " style={{'--pos':5}}> </div>
   <div className="item   " style={{'--pos':6}}> </div>
    <div className="item   " style={{'--pos':7}}> </div>
     <div className="item  " style={{'--pos':8}}></div>

</div>
<div className='content  absolute bottom-0   w-screen pb-64 flex justify-between' >
  <h1 dataContent='Virtual Reality' className='text-7xl leading-sung font-bold ml-auto mr-auto relative  '>Virtual Reality</h1>
    <div className="model"></div>
       
</div>
</div>
  )
}

export default Box1;