import Input from "./Input.jsx";
import { useRef } from "react";


export default function NewProject({onAdd}){
    const Title=useRef();
    const Description = useRef();
    const DueDate = useRef();

    function handleSave(){
        enteredTitle=Title.current.value,
        enteredDescription=Description.current.value,
        enteredDate=DueDate.current.value
         
       onAdd({

        Title:enteredTitle,
        Description:enteredDescription,
        DueDate:enteredDate

    })
    }
    return(
    <>
    <div className="w-[35rem] h-[20rem] bg-slate-800">
    <menu className="flex items-center justify-end gap-4 mt-8" >
        <li>
            <button
            onClick={handleSave}
         className="flex h-1/2 rounded-md active:bg-stone-400 hover:bg-slate-950 bg-black text-white hover:text-stone-50 font-bold text-xl">
            Save
            </button>
            </li>
        <li><button className="flex h-1/2  active:bg-stone-400 hover:bg-slate-300 hover:text-stone-50 font-bold text-xl">Cancel</button></li>
    </menu>
    <div>
         <Input ref={Title} label="Title"/>
         <Input ref={Description} label="Description" istextarea/>
         <Input type="date" ref={DueDate} label="Due Date" />
    </div>
    </div>
    </>
    );
}