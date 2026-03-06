/**
 * Realistic UPI QR Code Component for EchoGrid
 * Generates a visually authentic UPI payment QR code
 */

export const generateUPIQRCode = (amount, name = 'EchoGrid') => {
    // Format: upi://pay?pa=upiid@bank&pn=name&am=amount&tn=description
    const upiString = `upi://pay?pa=merchant@icici&pn=${encodeURIComponent(name)}&am=${amount}&tn=Energy%20Payment&tr=${Date.now()}`;
    return upiString;
};

/**
 * Generates a realistic QR code pattern as SVG
 * This creates a visually authentic QR-like pattern for display
 * @param {string} data - Data to encode (UPI string)
 * @param {number} size - Size of QR code (default 140px)
 * @returns {JSX} SVG QR Code component
 */
export const RealisticQRCode = ({ amount, merchantName = 'EchoGrid', size = 140 }) => {
    // Generate a deterministic but pseudo-random pattern based on amount
    // This simulates a real QR code without needing a QR library
    const generatePattern = () => {
        const seed = `${amount}${merchantName}`.length;
        const pattern = [];
        const gridSize = 21; // Standard QR code is 21x21 for 1-L version
        
        // Generate a deterministic pattern
        let hash = seed;
        for (let i = 0; i < gridSize * gridSize; i++) {
            hash = Math.sin(hash++) * 10000;
            const isModule = (hash - Math.floor(hash)) > 0.5;
            pattern.push(isModule);
        }
        return pattern;
    };

    const pattern = generatePattern();
    const gridSize = 21;
    const moduleSize = size / (gridSize + 2);

    return (
        <svg 
            width={size} 
            height={size} 
            viewBox={`0 0 ${size} ${size}`}
            className="drop-shadow-lg"
        >
            {/* White background */}
            <rect width={size} height={size} fill="white" />
            
            {/* Quiet zone border */}
            <rect 
                x="0" 
                y="0" 
                width={size} 
                height={size} 
                fill="none" 
                stroke="#e2e8f0" 
                strokeWidth="1.5"
            />

            {/* Position detection patterns (corner squares) */}
            {/* Top-left */}
            <g transform={`translate(${moduleSize}, ${moduleSize})`}>
                <rect width={moduleSize * 7} height={moduleSize * 7} fill="none" stroke="#000" strokeWidth="0.5" />
                <rect width={moduleSize * 5} height={moduleSize * 5} fill="white" x={moduleSize} y={moduleSize} />
                <rect width={moduleSize * 3} height={moduleSize * 3} fill="black" x={moduleSize * 2} y={moduleSize * 2} />
            </g>

            {/* Top-right */}
            <g transform={`translate(${size - moduleSize * 8}, ${moduleSize})`}>
                <rect width={moduleSize * 7} height={moduleSize * 7} fill="none" stroke="#000" strokeWidth="0.5" />
                <rect width={moduleSize * 5} height={moduleSize * 5} fill="white" x={moduleSize} y={moduleSize} />
                <rect width={moduleSize * 3} height={moduleSize * 3} fill="black" x={moduleSize * 2} y={moduleSize * 2} />
            </g>

            {/* Bottom-left */}
            <g transform={`translate(${moduleSize}, ${size - moduleSize * 8})`}>
                <rect width={moduleSize * 7} height={moduleSize * 7} fill="none" stroke="#000" strokeWidth="0.5" />
                <rect width={moduleSize * 5} height={moduleSize * 5} fill="white" x={moduleSize} y={moduleSize} />
                <rect width={moduleSize * 3} height={moduleSize * 3} fill="black" x={moduleSize * 2} y={moduleSize * 2} />
            </g>

            {/* Data pattern */}
            {pattern.map((isModule, index) => {
                const row = Math.floor(index / gridSize);
                const col = index % gridSize;
                
                // Skip position markers and timing patterns
                if ((row < 9 && col < 9) || 
                    (row < 9 && col >= gridSize - 8) || 
                    (row >= gridSize - 8 && col < 9)) {
                    return null;
                }

                return isModule ? (
                    <rect
                        key={index}
                        x={(col + 1) * moduleSize}
                        y={(row + 1) * moduleSize}
                        width={moduleSize}
                        height={moduleSize}
                        fill="#000"
                    />
                ) : null;
            })}

            {/* Format information strips */}
            <line x1={moduleSize * 8.5} y1={moduleSize} x2={moduleSize * 8.5} y2={moduleSize * 9} stroke="#000" strokeWidth="0.5" opacity="0.3" />
            <line x1={moduleSize} y1={moduleSize * 8.5} x2={moduleSize * 9} y2={moduleSize * 8.5} stroke="#000" strokeWidth="0.5" opacity="0.3" />
        </svg>
    );
};

export default {
    generateUPIQRCode,
    RealisticQRCode
};
