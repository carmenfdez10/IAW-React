import React from 'react'
import estilos from './body.module.css'
import BasicExample from './Card'
export default function Body() {
  return (
    <main className={estilos.main}>
        <section className={estilos.cardsContainer}>
            <BasicExample colorear='black' colorear2='red' titulo='Poesía visual' imagen='poesiavisual.png'/>
            <BasicExample colorear='black' colorear2='green' titulo='El IES Cura Valera participa en el X concurso INDALMAT' imagen='/indalmat.png'/>
            <BasicExample colorear='black' colorear2='purple' titulo='Escape Room Halloween' imagen='/escape-room-terror.jpeg'/>
        </section>
        <aside className={estilos.aside}>
          <h1>Menú con cosas</h1>
        </aside>
    </main>
  )
}
