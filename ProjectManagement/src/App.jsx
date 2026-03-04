import SideBar from "./components/sideBar";
import NewProject  from "./components/NewProject";
import NoProjectSelected from "./components/noProjectSelected";

function App() {
  return (
    <>

   <main className="h-screen flex gap-8 w-full ">
      <SideBar />
    <NoProjectSelected/>
    {!NoProjectSelected && <NewProject/>}
      </main>
    </>
  );
}

export default App;
