import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importação dos Componentes globais
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Importação das Páginas
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Dicas from './pages/Dicas';
import Contato from './pages/Contato';
import Playlist from './pages/Playlist';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/sobre" element={<Sobre />} />
                <Route path="/dicas" element={<Dicas />} />
                <Route path="/contato" element={<Contato />} />
                <Route path="/playlist" element={<Playlist />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

            <Footer />
        </BrowserRouter>
    );
}

export default App;
