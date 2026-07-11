import { useState, useEffect } from 'react'

// const App = () => {
//     const [page, setPage] = useState('HOME')

    // return (
    //     <div>
    //         <nav>
    //             <button onClick={() => setPage('HOME')}>Home</button>
    //             <button onClick={() => setPage('ABOUT')}>About</button>
    //             <button onClick={() => setPage('CONTACT')}>Contact</button>
    //         </nav>

    //         {page === 'HOME' && <Home />}
    //         {page === 'ABOUT' && <About />}
    //         {page === 'CONTACT' && <Contact />}
    //     </div>
    // )
// }

const App = () => {
    const [state,setState] = useState([])
    useEffect(()=>{
        setTimeout(()=>{
            setState(["hello","one","two"])
        },2000)
},[])
 if(state.length == 0){
    return <h1>loading...</h1>
 }
 return (
    <div>
        <h1>List Items</h1>
        {state.map((ele, index)=>{
            return <p key={index}>{ele}</p>
        })}
    </div>
 )
}
export default App
