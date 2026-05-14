import ColorHarmonizer from './components/ColorHarmonizer';
import './App.scss';

function App() {
    return (
        <div className="app">
            <header>
                <h1>Armonía de Colores y Objeto 2D</h1>
                <p>Selecciona un color de la armonía para cambiar el objeto</p>
            </header>
            <main>
                <ColorHarmonizer />
            </main>
        </div>
    );
}

export default App;
