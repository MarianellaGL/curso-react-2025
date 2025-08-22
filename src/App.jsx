import { Typography } from "@mui/material";
import "./App.css";
import Counter from "./Components/Counter";
import { LibraryMockup } from "./utils/LibraryMockUp";
import { funcionY } from "./utils/funciones";
import { useEffect } from "react";

const App = () => {
  const title = "Counter App";
  const total = funcionY();
  console.log(total);

  //hay dos tipos diferentes de funciones ---> void funciones vacias muy usadas en React NO retornan valor
  // función return que retorna valores a estas se le asigna una variable

  //array de dependencias

  return (
    <>
      <div>
        <Counter title={title} />
        <div>
          <div>
            {LibraryMockup.map(({ _id, titulo, autor, categoria }) => (
              <div key={_id}>
                <Typography variant="h6">{titulo}</Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;

//funcion -> retorna html
