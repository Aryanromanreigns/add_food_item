import { useState } from "react";

function Input({onAddItem}){
    const [value , setValue] = useState();
    

    const enterkey=(e)=>{
        if(e.key === 'Enter'){
            onAddItem (value);
            setValue('');
        }

    };
    return <input  value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={enterkey} placeholder='enter food item here ' type="text" />
}
export default Input;