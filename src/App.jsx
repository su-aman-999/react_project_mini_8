import "./App.css";
import Counting from "./components/Counting";

import { Provider } from "react-redux";
import stores from "./store/Stores";
function App() {
  return (
    <>
      <Provider store={stores}>
        <Counting></Counting>
      </Provider>
    </>
  );
}

export default App;
