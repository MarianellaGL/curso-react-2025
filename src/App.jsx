import {
  Button,
  FormControl,
  FormGroup,
  Input,
  TextField,
  Typography,
} from "@mui/material";
import "./App.css";
import { useEffect, useState } from "react";
import { getBooks } from "./services/getBooks";
import { initialValuesForm } from "./utils/initialValuesForm";

const App = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [valueForm, setValueForm] = useState(initialValuesForm);
  //hay dos tipos diferentes de funciones ---> void funciones vacias muy usadas en React NO retornan valor
  // función return que retorna valores a estas se le asigna una variable

  //array de dependencias

  useEffect(() => {
    getBooks()
      .then((res) => {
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

  const handleSubmitForm = (e) => {
    e.preventDefault();
    setValueForm(initialValuesForm);
  };

  const handleChangeForm = (e) => {
    const { name, value } = e.target;

    setValueForm((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <>
      <div>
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
      <div className="containerForm">
        <Typography> Subir nuevo libro </Typography>
        <form className="formulary" onSubmit={handleSubmitForm}>
          <TextField
            value={valueForm.autor ?? ""}
            name="autor"
            onChange={(e) => handleChangeForm(e)}
          />
          <TextField
            name="titulo"
            value={valueForm.titulo}
            onChange={(e) => handleChangeForm(e)}
          />
          <TextField
            name="categoria"
            value={valueForm.categoria}
            onChange={(e) => handleChangeForm(e)}
          />
          <TextField
            name="estado"
            value={valueForm.estado}
            onChange={(e) => handleChangeForm(e)}
          />
          <TextField
            name="fechaPrestamo"
            value={valueForm.fechaPrestamo}
            onChange={(e) => handleChangeForm(e)}
          />
          <TextField
            name="fechaDevolucion"
            value={valueForm.fetchaDevolucion}
            onChange={(e) => handleChangeForm(e)}
          />
          <button type="submit">Submit nuevo libro</button>
        </form>
      </div>
    </>
  );
};

export default App;

//funcion -> retorna html
