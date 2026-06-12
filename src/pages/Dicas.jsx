import Card from '../components/Card';

function Dicas() {
    return (
        <div className="page">
            <h1>Dicas para sua Girls Night</h1>

            <div className="cards">
                <Card titulo="🎬 Maratona de Filmes" descricao="Comédia, romance e clássicos." />

                <Card titulo="🍿 Cardápio" descricao="Pizzas, doces e snacks." />

                <Card titulo="🎲 Jogos" descricao="Jogos para rir muito." />

                <Card titulo="📸 Fotos" descricao="Cantinho instagramável." />
            </div>
        </div>
    );
}

export default Dicas;
