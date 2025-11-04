import { useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.css'

//handle submit nie dziala, jakies bledy
function handleSubmit(e) {
  e.preventDefault();

  const tytul = e.target.elements.tytul.value;
  const rodzaj = e.target.elements.rodzaj.value;

  console.log(`tytul: ${tytul}; rodzaj: ${rodzaj}`);
}

function App() {
  return (
    <>
      <form method="post" action={handleSubmit}>
        <div className="form-group">
        <label>Tytuł filmu:<br/><input name="name" className="form-control"/><br/></label><br/>
        <label>Rodzaj<br/>
          <select className="form-control">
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
