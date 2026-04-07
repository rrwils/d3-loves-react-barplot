import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Barplot from './Barplot'

const data = [
  { country: "United States", students: 68 , region: "Americas"},
  { country: "France", students: 21 , region: "Europe"},
  { country: "United Kingdom", students: 21 , region: "Europe"},
  { country: "Germany", students: 20 , region: "Europe"},
  { country: "Switzerland", students: 13 , region: "Europe"},
  { country: "Spain", students: 10 , region: "Europe"},
  { country: "Netherlands", students: 9 , region: "Europe"},
  { country: "India", students: 9 , region: "Asia"},
  { country: "Singapore", students: 8 , region: "Asia"},
  { country: "Ireland", students: 8 , region: "Europe"},
  { country: "Sweden", students: 7 , region: "Europe"},
  { country: "Australia", students: 7 , region: "Oceania"},
  { country: "Canada", students: 6 , region: "Americas"},
  { country: "Finland", students: 5 , region: "Europe"},
  { country: "Mexico", students: 4 , region: "Americas"},
  { country: "Brazil", students: 4 , region: "Americas"},
  { country: "Saudi Arabia", students: 3 , region: "Asia"},
  { country: "Romania", students: 3 , region: "Europe"},
  { country: "Philippines", students: 3 , region: "Asia"},
  { country: "New Zealand", students: 3 , region: "Oceania"},
]

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="chart">
        <h2>D3 Loves React, First Cohort Students by Country</h2>
        <Barplot data={data} />
      </section>
    </>
  )
}

export default App
