import React, { useState, useEffect, useRef } from 'react';
import '../styles/ColorHarmonizer.scss';

interface Harmony {
    type: string;
    val: string;
}

const ColorHarmonizer: React.FC = () => {
    const [hue, setHue] = useState<number>(180);
    const [randomColor, setRandomColor] = useState<string>('');
    const colorsRef = useRef<string[]>([]);
    
    const getHarmonies = (h: number): Harmony[] => {
        return [
            { type: 'Base', val: `hsl(${h}, 70%, 50%)` },
            { type: 'Complementario', val: `hsl(${(h + 180) % 360}, 70%, 50%)` },
            { type: 'Triada A', val: `hsl(${(h + 120) % 360}, 70%, 50%)` },
            { type: 'Triada B', val: `hsl(${(h + 240) % 360}, 70%, 50%)` },
        ];
    }

    const harmonies = getHarmonies(hue);
    const colors = harmonies.map(h => h.val);
    
    // Actualizar la referencia cuando cambien los colores
    colorsRef.current = colors;

    // Efecto para cambiar color aleatorio cada 2 segundos
    useEffect(() => {
        // Establecer un color inicial aleatorio
        const initialIndex = Math.floor(Math.random() * colorsRef.current.length);
        setRandomColor(colorsRef.current[initialIndex]);
        
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * colorsRef.current.length);
            setRandomColor(colorsRef.current[randomIndex]);
        }, 2000);

        return () => clearInterval(interval);
    }, []); // Array vacío - solo se ejecuta una vez al montar

    // Función para calcular los gradientes divididos en porcentajes iguales
    const getConicGradient = () => {
        const percentage = 100 / colors.length;
        let gradientString = '';
        colors.forEach((color, index) => {
            const start = index * percentage;
            const end = (index + 1) * percentage;
            gradientString += `${color} ${start}% ${end}%`;
            if (index < colors.length - 1) gradientString += ', ';
        });
        return `conic-gradient(${gradientString})`;
    };

    return (
        <div className="color-app-container">
            {/* Control de matiz */}
            <section className="harmonies">
                <div className="control">
                    <label htmlFor="hue-slider">
                        Matiz: {hue}°
                    </label>
                    <input
                        id="hue-slider"
                        type="range"
                        min="0"
                        max="360"
                        value={hue}
                        onChange={(e) => setHue(Number(e.target.value))}
                    />
                </div>
                
                {/* Tarjetas de colores armonizados */}
                <div className="grid">
                    {harmonies.map((harmony, index) => (
                        <div
                            key={index}
                            className="card"
                            style={{ backgroundColor: harmony.val }}
                        >
                            <span>{harmony.type}</span>
                            <small>{harmony.val}</small>
                        </div>
                    ))}
                </div>
            </section>

            {/* Sección de los dos círculos */}
            <section className="circles-section">
                <h3> Círculos de Colores</h3>
                
                <div className="circles-container">
                    {/* Círculo 1: Dividido en los 4 colores */}
                    <div className="circle-wrapper">
                        <h4>Círculo Dividido</h4>
                        <div className="circle-info">
                            <p>Colores distribuidos en porcentajes iguales</p>
                        </div>
                        <div
                            className="divided-circle"
                            style={{ background: getConicGradient() }}
                        >
                            
                        </div>
                        <div className="color-percentages">
                            {colors.map((color, index) => (
                                <div key={index} className="percentage-item">
                                    <div 
                                        className="color-dot" 
                                        style={{ backgroundColor: color }}
                                    ></div>
                                    <span>{harmonies[index].type}: 25%</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Círculo 2: Cambia de color aleatorio cada 2 segundos */}
                    <div className="circle-wrapper">
                        <h4>Círculo Aleatorio</h4>
                        <div className="circle-info">
                            <p>Cambia de color cada 2 segundos</p>
                        </div>
                        <div
                            className="random-circle"
                            style={{ 
                                backgroundColor: randomColor || colors[0],
                                transition: 'background-color 0.5s ease'
                            }}
                        >
                            
                        </div>
                        <div className="current-color">
                            <p>Color actual:</p>
                            <div 
                                className="current-color-box"
                                style={{ backgroundColor: randomColor || colors[0] }}
                            ></div>
                            <span>{randomColor || colors[0]}</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ColorHarmonizer;