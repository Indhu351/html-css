function order(callback){
  setTimeout(()=>{
    callback("order successfull")
},3000)
}
function dispatch(callback){
  setTimeout(()=>{
    callback("dispatch successfull")
},1000)
}
function shipping(callback){
  setTimeout(()=>{
    callback("shipping successfull")
},1000)
}
function deliver(callback){
  setTimeout(()=>{
    callback("deliver successfull")
},2000)
}
  order((orderres)=>{
  console.log(orderres);
    
     dispatch((res2)=>{
      console.log(res2);
      
      shipping((res3)=>{
        console.log(res3);
        
        deliver((res4)=>{
          console.log(res4);
        })
      })
    })
  })
