import { useState } from 'react'
import './Listagem.css'

export default function Listagem() {

    return(
        <>
        <main>
            <h1>Tabela de cadastros</h1>

             <table border="1">
            <tr>
                <td>Nome</td>
                <td>Email</td>
                <td>Senha</td>
                <td>Editar</td>
                <td>Excluir</td>
            </tr>

            <tr>
                <td>Vinicius Brazão</td>
                <td>viniciusbrazao@gmail.com</td>
                <td>braz40</td>
                <td>📝</td>
                <td>🗑️</td>
            </tr>

           <tr>
                <td>Guilherme Busnardo</td>
                <td>guilhermebusnardo</td>
                <td>Gb3rs</td>
                <td>📝</td>
                <td>🗑️</td>
            </tr>
        </table>

        </main>
        </>
    )
}