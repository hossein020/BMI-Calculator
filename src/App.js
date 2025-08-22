import { createContext, memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import BMICalculator from './BMICalculator'
import './App.css'

function App(){
    return(
      <>
      <BMICalculator />
      </>
    )
}

export default App