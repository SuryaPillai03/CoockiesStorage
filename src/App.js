// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import StorageScannerView from "./modules/storageScanner/StorageScannerView";

function App() {
  const handleStorageData = (data) => {
    console.log("Storage Scanner Output:", data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Privacy Insight – Storage Scanner</h1>
      
      <StorageScannerView onDataReady={handleStorageData} />
    </div>
  );
}

export default App;
