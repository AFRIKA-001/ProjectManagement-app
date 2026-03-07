import Input from "./Input.jsx";
import { useRef } from "react";


export default function NewProject({ onAdd }) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();

    function handleSave() {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDate = dueDate.current.value;
     if(enteredTitle.trim()===''||
     enteredDescription.trim()===''||
     enteredDate.trim()===''
    
    ){
        //return error modal here

    }
        onAdd({

            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDate

        });

    }
    function handlecancel(){

    }


    return (
        <>
            <div className="w-[35rem] h-[30rem] bg-slate-800 p-8 sm:w-[25] ">
                <menu className="flex items-center justify-end gap-4 mt-8" >
                    <li>
                       
                    </li>
                    <li><button className="flex h-1/2  active:bg-stone-400 hover:bg-slate-300 hover:text-stone-50 font-bold text-xl flex-1">Cancel</button></li>
                     <button
                            onClick={handleSave}
                            className="flex h-1/2 w-[4rem] rounded-md active:bg-stone-400 hover:bg-slate-950 bg-black text-white hover:text-stone-50 font-bold justify-center text-xl">
                            Save
                        </button>
                </menu>
                <div>
                    <Input ref={title} label="Title" />
                    <Input className="max-h-[8rem] p-3 bg-stone-400" ref={description} label="Description" istextarea />
                    <Input type="date" ref={dueDate} label="Due Date" />
                </div>
            </div>
        </>
    );
}