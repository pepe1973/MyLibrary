import { useEffect, useState } from 'react';
import delfinKonyvek01 from '../../public/js/delfin01.js';
import kozmoszKonyvek from '../../public/js/kozmosz.js';
import ujGalaktikaKonyvek from '../../public/js/ujgalaktika.js';
import metropolisKonyvek from '../../public/js/metropolis.js';
import Konyv from '../components/Konyv.jsx';
import './Konyvek.css';

const Osszes = () => {
    let osszesKonyvek = delfinKonyvek01.concat(kozmoszKonyvek, ujGalaktikaKonyvek, metropolisKonyvek);
    const [konyvek, setKonyvek] = useState([]);
    const [cimSzur, setCimszur] = useState(sessionStorage.getItem('szerzoSzures') || '');
    const [evSzur, setEvszur] = useState(sessionStorage.getItem('evSzures') || 0);
    const [zsaner, setZsaner] = useState(sessionStorage.getItem('zsaner') || '');

    useEffect(() => {
        if (zsaner === 'osszes') {
            function szures() {
                if (cimSzur.length > 0) {
                    let books = osszesKonyvek.filter((konyv) => {
                        const sz = konyv.szerzo.toLowerCase();
                        const ci = cimSzur.toLowerCase();

                        return sz.includes(ci);
                    });

                    if (books.length > 0) {
                        if (Number(evSzur) > 0) {
                            let evBooks = books.filter((konyv) => {
                                const ev = konyv.kiadasEve;

                                return ev === Number(evSzur);
                            });

                            if (evBooks.length > 0) setKonyvek(evBooks);
                            else setKonyvek([]);
                        } else {
                            setKonyvek(books);
                        }
                    } else {
                        setKonyvek([]);
                    }
                } else {
                    if (Number(evSzur) > 0) {
                        let books = osszesKonyvek.filter((konyv) => {
                            const ev = konyv.kiadasEve;

                            return ev === Number(evSzur);
                        });

                        if (books.length > 0) setKonyvek(books);
                        else setKonyvek([]);
                    } else {
                        setKonyvek(osszesKonyvek);
                    }
                }
            }

            szures();
        } else {
            setZsaner('osszes');
            setKonyvek(osszesKonyvek);
            sessionStorage.setItem('zsaner', 'osszes');
            sessionStorage.setItem('szerzoSzures', '');
            sessionStorage.setItem('evSzures', 0);
        }
    }, [cimSzur, evSzur]);

    return (
        <>
            <h1>Összes könyv ({konyvek.length} db)</h1>
            <div className="szurok">
                <div className="szerzo">
                    <span>Szerző: </span>
                    <input
                        type="text"
                        onChange={(e) => {
                            setCimszur(e.target.value);
                            sessionStorage.setItem('szerzoSzures', e.target.value);
                        }}
                    />
                </div>
                <div className="ev">
                    <span>Év: </span>
                    <input
                        type="number"
                        onChange={(e) => {
                            setEvszur(e.target.value);
                            sessionStorage.setItem('evSzures', e.target.value);
                        }}
                    />
                </div>
            </div>
            <div className="konyvek">
                {konyvek.map((konyv, index) => (
                    <Konyv
                        key={index}
                        konyv={konyv}
                        zsaner="osszes"
                        szam={osszesKonyvek.findIndex((konyvi) => konyvi.cim === konyv.cim)}
                    />
                ))}
            </div>
        </>
    );
};

export default Osszes;
