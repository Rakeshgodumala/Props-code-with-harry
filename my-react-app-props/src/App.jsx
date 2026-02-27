// App.jsx
import Navbar from "./components/Navbar";
import Card from "./components/Card";
import Footer from "./components/Footer";
import { CountProvider } from "./context/CountContext";
function App() {

  const cardinformation = [
    {id:"1", title:"Card 1", des:"Description of card 1"},
    {id:"2", title:"Card 2", des:"Description of card 2"},
    {id:"3", title:"Card 3", des:"Description of card 3"},
    {id:"4", title:"Card 4", des:"Description of card 4"},
    {id:"5", title:"Card 5", des:"Description of card 5"},
    {id:"6", title:"Card 6", des:"Description of card 6"}




  ]
  return (
    <CountProvider>
      <Navbar />
      <div className="card-container">
       {cardinformation.map((cardinfo)=>(

        <Card key={cardinfo.id} id={cardinfo.id} title={cardinfo.title} des={cardinfo.des} />


       ))}
       
      </div>
      <Footer />
    </CountProvider>
  );
}

export default App;
