import nopProjectSelectedimg from "../assets/no-projects.png"


export default function NoProjectSelected({ onSelectedProject }) {
    return (<>
        <div className="flex flex-col items-center gap-5 mx-auto font-bold text-xl m-[6rem]">
            <img src={nopProjectSelectedimg} alt="a no selected project image" className="w-20 h-35" />
            <h1 className="font-bold text-stone-950 text-center text-xl">No Project Selected</h1>
            <button onClick={onSelectedProject} className="rounded-sm bg-stone-500 hover:bg-stone-800 hover:text-stone-50 active:bg-black ">Add Project</button>
        </div>
    </>


    )
}