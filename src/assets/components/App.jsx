import { useState } from 'react';
import '../styles/index.css'
import {heroes} from '../heros.js'
import { farewell, randomWord } from '../farewell';
import {clsx} from 'clsx';
import Confetti from 'react-confetti'

function App() {

  const [word,setword] = useState(()=>randomWord())
  const [guess,setguess] = useState([])
  const alpha = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

  const wrongGuessCount = guess.filter(letter => !word.includes(letter)).length;

  const gameWon = word.split("").every(letter=>guess.includes(letter)) ;
  const gameLost = wrongGuessCount >= heroes.length - 1;
  const gameOver =  gameLost || gameWon;

  const lastGuess = guess[guess.length-1];
  const isLastGuessWrong = lastGuess && !word.includes(lastGuess);

  //FOR DISPLAYING THE HERO'S NAMES
  const hero_array = heroes.map((hero,index)=>{
    const isWrong = index < wrongGuessCount;
    const styles = {
      backgroundColor : hero.backgroundColor,
      color : hero.color
    }

    return(<span style={styles}  className={`chip ${isWrong ? "loss":""}`} key={hero.name}>{hero.name}</span>)
  })

  

  //FOR DISPLAYING THE LETTER'S OF THE WORD
  function guessedLetter(letter){
    setguess(prevguess=> 
      prevguess.includes(letter) ? prevguess : [...prevguess,letter])
  }
  const wordArray = word.toUpperCase().split("")
  
  const wordDisplay =wordArray.map((letter , index)=>{
    const showAll = gameLost || guess.includes(letter)
    const missedLetterClass = clsx (gameLost && !guess.includes(letter) && "missed-Letter")

    return (
     <span  key={index} className={missedLetterClass}>
        {showAll ? letter.toUpperCase() : ""}
     </span>
     ) 
  })
  
  //FOR THE KEYBOARD
  const keys = alpha.split("").map(keyele=>{
      const isGuessed = guess.includes(keyele)
      const isCorrect = isGuessed && word.includes(keyele)
      const isWrong = isGuessed && !word.includes(keyele)
      
      const Classname = clsx({
        correct : isCorrect,
        wrong : isWrong
      })

    return (<button 
      onClick={() => guessedLetter(keyele)} 
      className={Classname}
      key={keyele} 
      disabled={gameOver}
      >
        {keyele}
    </button>
    )
  }) 

  const stsClass = clsx("status-sec",{won:gameWon , loss:gameLost, farewell:isLastGuessWrong})

  function startNewGame(){
    setword(randomWord());
    setguess([]);
  }

  return (
    <main>
      {gameWon && < Confetti recycle={false} NumberofPieces={2000}/>}
      <header>
        <h1>Avengers : Endgame</h1>
        <p>Guess the word within 8 attempts to keep the Avengers alive and safe the world from Thanos</p>
      </header>

      <section className={stsClass}>        
          {gameOver ?(
             gameWon ?(
              <>
              <h2>You Done it!</h2>
              <p>now you are an Avenger!🎉</p>
              </> 
              ) : (
              <>
              <h2>You Lost the Battle</h2>
              <p>Your world will be destroyed 😭, Go get some help from Loki</p>
              </>
              )
              ) : 
          (
            isLastGuessWrong?<p>{farewell(heroes[wrongGuessCount-1].name)}</p>:null
          )
          }
      </section>

      <section className='hero-chips'>
        {hero_array}
      </section>

      <section className='word'>
        {wordDisplay}
      </section>

      <section className='keyboard'>
        {keys}
      </section>

      {gameOver && <section className='new-game'>
        <button onClick={startNewGame}>New Game</button>
      </section>}

    </main>
  )
}

export default App
