import './App.css'
import 'bootstrap/dist/css/bootstrap.css'
/*
************************************************************
  nazwa klasy:  App
  pola:         filmName - Przechowuje nazwę filmu z pola formularza o nazwie "name".
                filmType - Przechowuje rodzaj filmu z pola formularza o nazwie "type".

  metody:       handleSubmit, nie zwraca wartości - Wypisuje do konsoli zwrócone tytuł oraz rodzaj filmu z formularza.
  informacje:   Komponenty forlumarza umożliwiają użytkownikowi wypisanie tytułu filmu oraz wybranie rodzaju z 5 podanych
                i po kliknięciu przycisku "Dodaj" wypisaniu ich do konsoli.
  autor:        12345678901 (Daniil G).
************************************************************
*/
function handleSubmit(e) {
  const filmName = e.get("name");
  const filmType = e.get("type");

  console.log(`tytul: ${filmName}, rodzaj: ${filmType}`);
}

function App() {
  return (
    <>
      <form method="post" action={handleSubmit}>
        <div className="form-group">
        <label>Tytuł filmu:<br/><input name="name" className="form-control"/><br/></label><br/>
        <label>Rodzaj<br/>
          <select className="form-control" name='type'>
            <option></option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </label><br/>
        <input className="btn btn-primary" type="submit" value="Dodaj"/>
        </div>
      </form>
    </>
  )
}

export default App
