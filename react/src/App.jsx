
import './index.css'
import Card from './component/Card'

const App = () => {
  return (
    <div className='parent'>




      <Card user='Dibya' age={18} img='https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
        <Card user='Binayak' age={20} img='https://images.unsplash.com/photo-1662215609892-8779a8e9c575?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
     <Card user='Rahul' age={30} img='https://images.unsplash.com/photo-1501432377862-3d0432b87a14?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>

    </div>
  )
}

export default App
