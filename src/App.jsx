import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Delfin01 from './pages/Delfin01';
import Egyedi from './pages/Egyedi';
import Kozmosz from './pages/Kozmosz';
import Ujgalaktika from './pages/Ujgalaktika';
import Metropolis from './pages/Metropolis';
import Osszes from './pages/Osszes';
import './App.css';

function App() {
    return (
        <BrowserRouter>
            <div className="tarto">
                <Navbar />
                <div className="jobboldal">
                    <Routes>
                        <Route
                            path="/"
                            element={<Home />}
                        />
                        <Route
                            path="/osszes"
                            element={<Osszes />}
                        />
                        <Route
                            path="/delfin01"
                            element={<Delfin01 />}
                        />
                        <Route
                            path="/kozmosz"
                            element={<Kozmosz />}
                        />
                        <Route
                            path="/ujgalaktika"
                            element={<Ujgalaktika />}
                        />
                        <Route
                            path="/metropolis"
                            element={<Metropolis />}
                        />
                        <Route
                            path="/egyedi/:zsaner/:index"
                            element={<Egyedi />}
                        />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}

export default App;
