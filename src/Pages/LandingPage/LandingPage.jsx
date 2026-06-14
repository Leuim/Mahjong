import React, { useState } from 'react'
import { Link } from 'react-router-dom'
const LandingPage = () => {
    const [num, setNum] = useState(0)

    const increment = () =>{       
        setNum(num + 1)
        // console.log(num);
    }
  return (
    <div>LandingPage
    <button onClick={increment}>
        The number is {num}
    </button>
    <button>
      <Link to={'/Playboard'}>
      Play
      </Link>
    </button>
    <button>
      LeaderBoards
    </button>
    </div>
  )
}

export default LandingPage