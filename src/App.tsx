import UserCard from "./UserCard";
import "./App.css";
function App() {
 const data: {
    name: string;
    image: string;
}[] =[
    {
      name:"niranjana",
      image:"https://static0.srcdn.com/wordpress/wp-content/uploads/2023/09/poke-mon-horizons-pikachu-isn-t-just-great-he-s-the-reboot-s-best-character.jpg?q=50&fit=crop&w=1008&h=693&dpr=1.5"
    },
    {
      name:"hiba",
      image:"https://i.imgur.com/yIBKB4V.png"
    }
  ]  
  return (
    <div className="Appheader">
      <h1 className="head">User Cards</h1>
    <div className="card-container">
      {
        data?.map((item,index)=>(
<UserCard
key={index}
        name={item.name}
        
        image={item.image}
      />
        ))
      }
      </div>

    </div>
  );
}

export default App;