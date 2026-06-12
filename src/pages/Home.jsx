import Card from '../components/Card';

function Home() {
    return (
        <div className="page">
            <h1>Girls Night Club</h1>

            <p>As melhores ideias para uma noite incrível com suas amigas.</p>

            <div className="cards">
                <Card titulo="🎬 Filmes" descricao="Sugestões para maratonar." />

                <Card titulo="🍕 Comidas" descricao="Lanches deliciosos." />

                <Card titulo="🎲 Jogos" descricao="Diversão garantida." />
            </div>
        </div>
    );
}

export default Home;
