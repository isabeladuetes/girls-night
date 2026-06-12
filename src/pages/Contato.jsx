function Contato() {
    return (
        <div className="page">
            <h1>Contato</h1>

            <p>📧 contato@girlsnight.com</p>
            <p>📱 (11) 99999-9999</p>
            <p>📍 São Paulo - SP</p>

            <form className="formulario">
                <input type="text" placeholder="Nome" />

                <input type="email" placeholder="Email" />

                <textarea placeholder="Mensagem" rows="5"></textarea>

                <button>Enviar</button>
            </form>
        </div>
    );
}

export default Contato;
