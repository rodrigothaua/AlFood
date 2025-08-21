import { useEffect, useState } from 'react';
import IRestaurante from '../../interfaces/IRestaurante';
import style from './ListaRestaurantes.module.scss';
import Restaurante from './Restaurante';
import axios from 'axios';
import { IPaginacao } from '../../interfaces/IPaginacao';

//const axios = require('axios')

const ListaRestaurantes = () => {

  const [restaurantes, setRestaurantes] = useState<IRestaurante[]>([]);
  const [proximaPagina, setProximaPagina] = useState<string | null>(null);

  useEffect(() => {
    // Obter restaurantes
    axios.get<IPaginacao<IRestaurante>>('http://localhost:8000/api/v1/restaurantes/')
      .then(function (response) {
        // Atualizar o estado com os dados recebidos
        setRestaurantes(response.data.results);
        setProximaPagina(response.data.next);
      })
      .catch(function (error) {
        console.error('Erro ao obter restaurantes:', error);
      });
  }, [])

  const carregarMais = () => {
    if (proximaPagina) {
      axios.get<IPaginacao<IRestaurante>>(proximaPagina)
        .then(function (response) {
          setRestaurantes([...restaurantes, ...response.data.results]);
          setProximaPagina(response.data.next);
        })
        .catch(function (error) {
          console.error('Erro ao obter mais restaurantes:', error);
        });
    }
  }

  return (
    <section className={style.ListaRestaurantes}>
      <h1>Os restaurantes mais <em>bacanas</em>!</h1>
      {restaurantes?.map(item => <Restaurante restaurante={item} key={item.id} />)}
      {proximaPagina && <button onClick={() => carregarMais()}>Carregar mais</button>}
    </section>
  )
}

export default ListaRestaurantes