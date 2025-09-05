// import logo from './logo.svg';
import './App.css';
import {SnackbarProvider} from "notistack";
import Homepage from './Homepage';

function App() {
  return (
    <SnackbarProvider>
    <div>
      <Homepage />
    </div>
    </SnackbarProvider>
  );
}

export default App;
