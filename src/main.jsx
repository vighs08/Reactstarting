// const { createRoot } = ReactDOM;
// import {create}React from 'react';
// function Son(props) {
//   return (
//     <div style={{ background: 'lightgreen', padding: '20px', margin:'10px' }}>
//       <h1>Son</h1>
//       <div>{props.children}</div>
//     </div>
//   );
// }

// function Daughter(props) {
//   return (
//     <div style={{ background: 'lightblue', padding: '20px', margin:'10px' }}>
//       <h2>Daughter</h2>
//       <div>{props.children}</div>
//     </div>
//   );
// }

// function Parent() {
//   return (
//     <div>
//       <h1>My Two Children</h1>

//       <Son>
//         <p>
//           This was written in the Parent component,
//           but displayed as a part of the Son component
//         </p>
//       </Son>

//       <Daughter>
//         <p>
//           This was written in the Parent component,
//           but displayed as a part of the Daughter component
//         </p>
//       </Daughter>
//     </div>
//   );
// }

// createRoot(document.getElementById('root')).render(
//   <Parent />
// );
import { createRoot } from 'react-dom/client';
import {useState} from 'react';

function MadeGoal() {
  return <h2>Goal Made!</h2>;
}

function MissedGoal() {
  return <h2>Goal Missed!</h2>;
}

function Goal(props) {
  const isGoal = props.isGoal;

  if (isGoal) {
    return <MadeGoal />;
  }

  return <MissedGoal />;
}

function Son(props) {
  return (
    <div style={{ background: 'lightgreen', padding: '10px', margin:'10px' }}>
      <h2>Son</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Daughter(props) {
  return (
    <div style={{ background: 'lightblue', padding: '10px', margin:'10px' }}>
      <h2>Daughter</h2>
      <div>{props.children}</div>
    </div>
  );
}

function Car(props) {
  return (
    <>
    {props.brand && <h2> I love my {props.brand} !</h2>}
    </>
  );
}

function Parent() {
  return (
    <div>
      <h1>My Two Children</h1>

      <Son>
        <p>
          This was written in the Parent component,
          but displayed as part of the Son component
        </p>
      </Son>

      <Daughter>
        <p>
          This was written in the Parent component,
          but displayed as part of the Daughter component
        </p>
      </Daughter>

      <Car brand="Ford"  />

      <Goal isGoal={true} />
    </div>
  );
}
function Mycar()
{
  const carinfo =[
    {id: 1001, brand: 'Ford'},
    {id: 1002, brand: 'BMW'},
    {id: 1003, brand: 'Audi'}
  ];
  return(
    <>
    <h1>My Car</h1>
    <ul>
      {carinfo.map((car) => <li key={car.id}>I am a {car.brand}</li>)}
    </ul>
    </>
  );
}
function FavoriteColor(){
const [color,setColor]=useState("red");
return  <h1> my favorite color is {color}!</h1>
}

createRoot(document.getElementById('root')).render(
  <>
  <Parent />
  <Mycar />
  <FavoriteColor />
  </>
);
