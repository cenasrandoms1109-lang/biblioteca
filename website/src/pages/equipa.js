import React from 'react';
import Layout from '@theme/Layout';
import styles from './equipa.module.css';

const membros = [
  {
    nome: 'João Balbino',
    funcao: 'Coordenadora',
  },
  {
    nome: 'Gonçalo Losada',
    funcao: 'Programador',    
  },
  {
    nome: 'Diogo Caetano',
    funcao: 'Programador',
  },
  {
    nome: 'Kristian Saraiva',
    funcao: 'Programador',
  }
];

function Membro({nome, funcao, foto, link}) {
  return (
    <div className={styles.cartao}>
      <img className={styles.foto} src={foto} alt={nome} />
      <h3>{nome}</h3>
      <p>{funcao}</p>
      {link && <a href={link}>Perfil</a>}
    </div>
  );
}

export default function Equipa() {
  return (
    <Layout title="Equipa" description="Conheça a nossa equipa">
      <main className="container margin-vert--lg">
        <h1>A nossa equipa</h1>
        <div className={styles.grelha}>
          {membros.map((m) => (
            <Membro key={m.nome} {...m} />
          ))}
        </div>
      </main>
    </Layout>
  );
}