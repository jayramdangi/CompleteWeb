


// const element = React.createElement("h1", {}, "hello coder army"); 



// ReactDOM.render(element, document.getElementById('root')); 

// above method is deprecated in react 18


const element = React.createElement("h1", {}, "hello coder army");

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(element);


