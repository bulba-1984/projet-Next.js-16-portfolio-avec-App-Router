import Header from '../../components/Header';
import Image from 'next/image';

export default function Projects() {
  return (
    <div>
      <Header />
      <h1>Mes Projets</h1>
      <div>
        <Image src='/images/projet1.png' alt='Projet 1' width={500} height={300} />
      </div>
    </div>
  );
}
