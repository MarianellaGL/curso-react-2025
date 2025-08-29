import { Typography } from "@mui/material";
import "./App.css";
import Counter from "./Components/Counter";
import { LibraryMockup } from "./utils/LibraryMockUp";
import { funcionY } from "./utils/funciones";
import { useEffect, useState } from "react";
import { getBooks } from "./services/getBooks";

const App = () => {
  const title = "Counter App";
  const total = funcionY();
  const [isVisible, setIsVisible] = useState(false);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  //hay dos tipos diferentes de funciones ---> void funciones vacias muy usadas en React NO retornan valor
  // función return que retorna valores a estas se le asigna una variable

  //array de dependencias

  useEffect(() => {
    getBooks()
      .then((res) => {
        console.log(res);
        if (res?.length > 0) {
          setLoading(false);
          setBooks(res);
        }
      })
      .catch((e) => console.error(e));
  }, []);

  if (loading) {
    return <p>loading</p>;
  }

  return (
    <>
      <div>
        {/* <Counter
          title={title}
          isVisible={isVisible}
          setIsVisible={setIsVisible}
        />*/}
        <div>
          <div>
            {books?.map(({ _id, titulo, autor, categoria }) => (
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
