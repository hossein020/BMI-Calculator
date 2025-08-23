import { useState } from 'react'
import './BMICalculator.css'

function BMICalculator() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [message, setMessage] = useState('');
    const [weightDiff, setWeightDiff] = useState('');

    const BMICalculatorHandler = () => {
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);
        if (h > 0 && w > 0) {
            const bmiValue = ((w / (h * h)).toFixed(2))
            setBmi(bmiValue);

            if (bmiValue < 16) {
                setMessage('لاغری شدید')
            } else if (bmiValue >= 16 && bmiValue < 18.5) {
                setMessage('کمبود وزن')
            } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
                setMessage('وزن ایده آل')
            } else if (bmiValue >= 25 && bmiValue <= 29.9) {
                setMessage('اضافه وزن')
            } else {
                setMessage('چاقی مفرط')
            }

            const normalLow = 18.5 * h * h;
            const normalHigh = 24.9 * h * h;
            if(bmiValue < 18.5){
                const diff = (normalLow - w).toFixed(2)
                setWeightDiff(`شما ${diff}کیلو گرم کمبود وزن دارید`)
            }else if(bmiValue > 24.9){
                const diff = (w - normalHigh).toFixed(2)
                setWeightDiff(`شما ${diff}کیلو گرم اضافه وزن دارید`)
            }else{
                setWeightDiff('وزن شما در محدوده نرمال است')
            }
        }
    }
    return (
        <>
            <div className='bmi'>
                <div className='weight'>
                    <h2 className='h2-weight'>وزن خود را وارد کنید</h2>
                    <input type="number"
                        placeholder='وزن خود را وارد کنید'
                        min='1'
                        onChange={(e) => setWeight(e.target.value)}
                    />
                </div>
                <div className='height'>
                    <h2 className='h2-height'>قد خود را وارد کنید</h2>
                    <input type="number"
                        placeholder='قد خود را وارد کنید'
                        min='1'
                        onChange={(e) => setHeight(e.target.value)}
                    />
                </div>
                <button className='bmicalculator' onClick={BMICalculatorHandler}>BMICalculator</button>

                {bmi && (
                    <div className='result'>
                        <h2>your BMI is : {bmi}</h2>
                        <p>{message}</p>
                        <p>{weightDiff}</p>
                    </div>
                )}
            </div>
        </>
    )
}
export default BMICalculator