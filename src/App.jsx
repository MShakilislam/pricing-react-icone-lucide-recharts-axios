
import { Suspense } from 'react'
import './App.css'
import DysiNav from './assets/componens/dysiNav/DysiNav'
import NavBar from './assets/componens/navbar/NavBar'
import PrasingOption from './assets/componens/PrisingOption/PrasingOption'
import ResultChart from './assets/componens/ResultChart/ResultChart'
import MarksDta from './assets/componens/MarksChart/MarksChart'
import axios from 'axios'

const pricingPromis = fetch("pricingData.json").then(res => res.json())
const marksData = axios.get('marksChart.json')

function App() {

  return (
    <>
      <header>
        <NavBar></NavBar>
        {/* <DysiNav></DysiNav> */}
      </header>
      <main>
        <Suspense fallback={<span className="loading text-center loading-spinner loading-xl"></span>}>
          <PrasingOption pricingPromis={pricingPromis}></PrasingOption>
        </Suspense>
        
        <Suspense fallback={<span className="loading text-center loading-spinner loading-xl"></span>}>
          <MarksDta marksData={marksData}></MarksDta>
        </Suspense>

        <ResultChart></ResultChart>
      </main>
    </>
  )
}

export default App
