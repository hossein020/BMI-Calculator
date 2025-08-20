import { createContext, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './App.css'


function App() {
    const [target, setTarget] = useState(Math.floor(Math.random() * 10) + 1);
    const [guess, setGuess] = useState('');
    const [message, setMessage] = useState('');
    const [attempts, setAttempts] = useState(0);

    const clickHandlerGuess = () => {
        if (message.includes("آفرین") || attempts >= 5) return; // بازی تموم شده

        const num = Number(guess);
        if (isNaN(num)) {
            setMessage("لطفا یه عدد وارد کن");
            return;
        }
        if (num < 0 || num > 11) {
            setMessage("عدد باید بین ۱ تا ۱۰ باشه");
            return;
        }

        setAttempts(prev => {
            const newAttempts = prev + 1;

            if (num === target) {
                setMessage(`🎉 آفرین درست حدس زدی در تلاش ${newAttempts}`);
            } else if (newAttempts >= 5) {
                setMessage(`❌ باختی! جواب درست ${target} بود`);
            } else if (num < target) {
                setMessage('🔼 عدد بزرگتره');
            } else {
                setMessage('🔽 عدد کوچیکتره');
            }

            return newAttempts;
        });

        setGuess('');
    }

    const clickHandlerResetGame = () => {
        setTarget(Math.floor(Math.random() * 10) + 1);
        setGuess('');
        setMessage('');
        setAttempts(0);
    }

    return (
        <div className='game-guess'>
            <h1>بازی حدس اعداد</h1>
            <input
                type="number"
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && clickHandlerGuess()}
                placeholder='... یه عدد بین ۱ تا ۱۰ بزن '
            />
            <button className="guess-btn" onClick={clickHandlerGuess}>حدس بزن</button>
            <button className="reset-btn" onClick={clickHandlerResetGame}>شروع دوباره</button>
            
            {/* پیام با رنگ */}
            <p className={
                message.includes("آفرین") ? "success" :
                message.includes("باختی") ? "fail" : "normal"
            }>
                {message}
            </p>
            
            <p>تعداد تلاش ها : {attempts} / 5</p>
        </div>
    )
}
export default App