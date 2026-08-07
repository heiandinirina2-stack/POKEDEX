import { useState } from "react";

function Count(){
       /* const increment = ()=> {
            Count = count + 1;
            console.log( "Count: ",Count);
            return Count;
        }*/
       const [count, setCount] = useState(0);
       const increment = () =>{
        setCount(count + 1);
       };
     return (
        <>
        <p>Count: {count}</p>
        <button onClick={increment}>Increment</button>
        </>
    )
}
export default Count;