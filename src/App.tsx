import styles from "./app.module.css"

import { Tip } from "./components/Tip"
import { Input } from "./components/Input"
import { Header } from "./components/Header"
import { Letter } from "./components/Letter"
import { Button } from "./components/Button"
import { LettersUsed } from "./components/LettersUsed"


export default function App(){
  function handleRestartGame() {
    alert("Reiniciar o jogo")
  }

  return (
    <div className={styles.container}>
      <main>
        <Header current={5} max={10} onRestart={handleRestartGame}/>

        <Tip tip="Linguagem de programação dinâmica"></Tip>

        <div className={styles.word}>
          <Letter value="R"/>
          <Letter value=""/>
          <Letter value="A"/>
          <Letter value=""/>
          <Letter value="T"/>
        </div>

        <h4>Palpite</h4>

        <div className={styles.guess}>
          <Input autoFocus maxLength={1} placeholder="?"/>
          <Button title="Confirmar"/>
        </div>
        <LettersUsed />
      </main>
    </div>
  )
}