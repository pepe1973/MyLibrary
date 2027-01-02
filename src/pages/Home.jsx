import { Link } from 'react-router-dom';
import delfinKonyvek01 from '../../public/js/delfin01.js';
import kozmoszKonyvek from '../../public/js/kozmosz.js';
import ujGalaktikaKonyvek from '../../public/js/ujgalaktika.js';
import metropolisKonyvek from '../../public/js/metropolis.js';
import './Home.css';

const Home = () => {
    let delfin01 = delfinKonyvek01.length;
    let kozmosz = kozmoszKonyvek.length - 1;
    let ujgalaktika = ujGalaktikaKonyvek.length;
    let metropolis = metropolisKonyvek.length;
    let osszes = delfin01 + kozmosz + ujgalaktika + metropolis;

    return (
        <div className="home-kontener">
            <h1>Könyvtáram</h1>
            <ol>
                <li>Delfin Könnyvek (1964-1979) =&gt; {delfin01} db</li>
                <li>Kozmosz Fantasztikus Könyvek (1969-1987) =&gt; {kozmosz} db</li>
                <li>Galaktika Fantasztikus Könyvek (2005-) =&gt; {ujgalaktika} db</li>
                <li>Metropolis Könyvek (2007-) =&gt; {metropolis} db</li>
            </ol>
            <hr />
            <p>
                <Link to="/osszes">Összes könyv</Link>: {osszes} db
            </p>
        </div>
    );
};

export default Home;
