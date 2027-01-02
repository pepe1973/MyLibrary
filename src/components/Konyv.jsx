import './Konyv.css';

const Konyv = ({ konyv, zsaner, szam }) => {
    function megnezem() {
        window.location.href = `/egyedi/${zsaner}/${szam}`;
    }

    return (
        <div className="konyvtarto">
            <h3>
                {szam + 1}. {konyv.szerzo}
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
            {zsaner === 'metropolis' ? (
                <p className="zsaner">
                    <span className="kiemel">Sorozat</span>: {konyv.sorozat}
                </p>
            ) : (
                <></>
            )}
            <p>
                <button onClick={megnezem}>Megnézem</button>
            </p>
        </div>
    );
};

export default Konyv;
