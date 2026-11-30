import './App.css';
import { useState } from 'react';

function App() {
  ///- list with three messages
  const messages = ["i think", "therefore", "i am", "i have a dream","i am groot", "i am legend"];
  

  const [counter, setcounter] = useState(1);
  // OPEN AND CLOSE BUTTON
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="App">
      <h1 className='title'>Slice by Kal-el Rohttia</h1>
      <section className='slicewrapper'>
        <div className='numberWrapper'>
          <div className={counter == 1 ? "active" : ""}><p>1</p></div>
          <div className={counter == 2 ? "active" : ""}><p>2</p></div>
          <div className={counter == 3 ? "active" : ""}><p>3</p></div>
           <div className={counter == 4 ? "active" : ""}><p>4</p></div>
          <div className={counter == 5 ? "active" : ""}><p>5</p></div>
          <div className={counter == 6 ? "active" : ""}><p>6</p></div>
        </div>

        <p className='msg'>{counter} <em style = {{color: 'blue'}}> - {messages[counter - 1]}</em></p>

        <div className='btngroup'>
          <button onClick={function(){counter > 1 ? setcounter(counter-1) : setcounter(1)}}>Previous</button>
          <button onClick={function(){counter < messages.length ? setcounter(counter+1) : setcounter(1)}}>Next</button>
        </div>
      </section>
  <h1>Open and close session</h1>
<section className='container'>
    <div className='info'>
        <b>Cat (Felis catus)</b>, commonly referred to as the domeestic cat or house cat <button onClick={() => setIsOpen(!isOpen)}>Open/Close</button>
    </div>

    <article>
        {
            isOpen &&
            (
                <div className='readmore'>
                    <p>The cat (Felis catus) is a domestic species of small carnivorous mammal. It is the only domesticated species in the family Felidae and is often referred to as the domestic cat to distinguish it from wild members of the family. A cat can either be a house cat, a farm cat or a feral cat; the latter ranges freely and avoids human contact. Domestic cats are valued by humans for companionship and their ability to hunt rodents. About 60 cat breeds are recognized by various cat registries.</p>


                </div>
            )
        }
    </article>
</section>
<h1>Forms</h1>

<form className='myform'>
    <fieldset>
        <legend>Form in ReactJS</legend>
        <div className='formgroup'>
            <label>Enter username
                <input
                type='text'
                id='name'
                className='inputstyle'
                name='username'
                placeholder='Enter username'
                />
            </label>
        </div>
        <button type='submit' className='btn'>Submit</button>
    </fieldset>
</form>

    </div>
  );
}

export default App;