import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import delfinKonyvek01 from '../../public/js/delfin01.js';
import kozmoszKonyvek from '../../public/js/kozmosz.js';
import ujGalaktikaKonyvek from '../../public/js/ujgalaktika.js';
import metropolisKonyvek from '../../public/js/metropolis.js';
import './Egyedi.css';

const Egyedi = () => {
    let osszesKonyvek = delfinKonyvek01.concat(kozmoszKonyvek, ujGalaktikaKonyvek, metropolisKonyvek);
    const [konyv, setKony] = useState({});
    const { zsaner, index } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        let szamlalo = Number(index);
        if (zsaner === 'osszes') setKony(osszesKonyvek[szamlalo]);
        else if (zsaner === 'delfin01') setKony(delfinKonyvek01[szamlalo]);
        else if (zsaner === 'kozmosz') setKony(kozmoszKonyvek[szamlalo]);
        else if (zsaner === 'ujgalaktika') setKony(ujGalaktikaKonyvek[szamlalo]);
        else if (zsaner === 'metropolis') setKony(metropolisKonyvek[szamlalo]);
    }, []);

    return (
        <div className="egyeditarto">
            <h3>
                {Number(index) + 1}. {konyv.szerzo}
            </h3>
            <h4>{konyv.cim}</h4>
            <div className="keptarto">
                <img src={`/image/${konyv.kep}`} />
                {konyv.olvasott ? (
                    <div className="badge">
                        <img src="/image/book.png" />
                    </div>
                ) : (
                    <></>
                )}
            </div>
            <p>
                <span className="kiemel">Kiadás éve</span>: {konyv.kiadasEve}
            </p>
            <p>
                <span className="kiemel">Oldalszám</span>: {konyv.oldalszam}
            </p>
            <p>
                <span className="kiemel">Tartalom</span>: {konyv.tartalom}
            </p>
            {zsaner === 'metropolis' ? (
                <p className="zsaner">
                    <span className="kiemel">Sorozat</span>: {konyv.sorozat}
                </p>
            ) : (
                <></>
            )}
            <button onClick={() => navigate(-1)}>Vissza</button>
        </div>
    );
};

export default Egyedi;
