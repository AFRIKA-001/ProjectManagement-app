import Input from "./Input.jsx";


export default function NewProject(){
    return(
    <>
    <div className="w-[35rem] h-[20rem] bg-slate-800">
    <menu className="flex items-center justify-end gap-4 mt-8" >
        <li><button className="flex h-1/2 rounded-md active:bg-stone-400 hover:bg-slate-900 hover:text-stone-50">Save</button></li>
        <li><button className="flex h-1/2  active:bg-stone-400 hover:bg-slate-300 hover:text-stone-50">Cancel</button></li>
    </menu>
    <div>
         <Input label="Title"/>
         <Input label="Description" istextarea/>
         <Input label="Due Date" />
    </div>
    </div>
    </>
    );
}