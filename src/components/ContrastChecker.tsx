import React, { useState } from 'react';
//import '../styles/ContrastChecker.scss'; 

const ContrastChecker: React.FC = () => {
    const [bgColor, setBgColor] = useState<string>('#646cff');
    
    return (
        <section className="contrast-tool">
            <h3>Prueba Contraste</h3>
            <div className="color-controls">
                <input 
                    type="text" 
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    placeholder="#646cff"
                />
                <input 
                    type="color" 
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                />
            </div>
            <div className="preview-box" style={{backgroundColor: bgColor}}>
                <p>Texto de ejemplo con {bgColor}</p>
            </div>
        </section>
    );
}

export default ContrastChecker;