import { list } from "postcss";

export default function SideBar({ onSelectedProject, projects ,title}) {
    return (
        <>


            <aside className="h-screen max-w-[15rem] bg-slate-800  md:w-72" >
                <h1 className=" text-white text-3xl text-center ">Your Projects</h1>
                <div>
                    <button
                        onClick={onSelectedProject}
                        className=" text-xl  hover:text-stone-100 hover:bg-slate-400  mt-8 rounded font-bold md:w-64 active:bg-slate-500">
                        +add project
                    </button>
{/*                    
                    <button className="text-xl  hover:text-stone-100 hover:bg-slate-400 opacity-100 mt-6  md:w-64 rounded font-bold active:bg-slate-500">
                        master react
                    </button> */}

                    <ul>
                        {projects.map((project) => (
                            <li key={project.id}>
                                <button className="text-xl hover:text-stone-100 hover:bg-slate-400 opacity-100 mt-6 md:w-64 rounded font-bold active:bg-slate-500">
                                    {project.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </aside>

        </>

    );
}
