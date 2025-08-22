import { useState } from 'react'
import './BMICalculator.css'

function BMICalculator() {
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [message, setMessage] = useState('');
    const [weightDiff, setWeightDiff] = useState('')

    const CalculateBMIHandler = () =>{
        const h = parseFloat(height) / 100;
        const w = parseFloat(weight);
        if(h > 0 && w > 0){
           const bmiValue = ((w / (h * h)).toFixed(2));
           setBmi(bmiValue)

            if(bmiValue < 16){
                setMessage('لاغری شدید')
            }else if(bmiValue >= 16 && bmiValue < 18.5){
                setMessage('کمبود وزن')
            }else if(bmiValue >=18.5 && bmiValue <= 24.9){
                setMessage('وزن نرمال')
            }else if(bmiValue >= 25 && bmiValue <= 29.9){
                setMessage("اضافه وزن")
            }else{
                setMessage('چاقی')
            }
            const normalLow = 18.5 * h * h;
            const normalHigh = 24.9 * h * h;
            if(bmiValue < 18.5){
              const diff = (normalLow - w).toFixed(2);
              setWeightDiff(`شما ${diff} کیلوگرم کمبود وزن دارید.`);
            } else if(bmiValue > 24.9){
              const diff = (w - normalHigh).toFixed(2);
              setWeightDiff(`شما ${diff} کیلوگرم اضافه وزن دارید.`);
            } else{
              setWeightDiff('وزن شما در محدوده نرمال است.');
            }
          }
        }  
    return (
        <>
        <div className='bmi'>
            <div className='weight'>
                <h1 className='h1-weight'>وزن خود رو وارد کنید</h1>
                <input 
                type="number"
                min='1' 
                placeholder='Enter your weight'
                onChange={(e) => setWeight(e.target.value)}
                />
                <h1 className='h1-height'>قد خور را وارد کنید</h1>
                <input 
                type="number" 
                min='1'
                placeholder='Enter your height'
                onChange={(e) => setHeight(e.target.value)}
                />
            </div>
            <button onClick={CalculateBMIHandler}>Calculate</button>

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