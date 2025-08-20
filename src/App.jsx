import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './index.css'
import HWL_4 from '../src/components/homework4';

function App() {

  return (
    <>
      <div className='Icons'>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="Logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="Logo react" alt="React logo" />
        </a>
      </div>
      <div className='Text'>
        <h1>Vite + React</h1>
      </div>
      <div>
        <HWL_4 />
      </div>
    </>
  )
}

export default App
