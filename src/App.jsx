import { useEffect, useState } from "react"


function App() {

  const api_url = 'https://lanciweb.github.io/demo/api/actors/'
  const [actors, setActors] = useState([])

  useEffect(() => {

    fetch(api_url)
      .then(response => response.json())
      .then(data => {

        console.log(data);


      })
  }, [])

  return (
    <>
      <h1 className="text-center">Actor list</h1>
    </>
  )
}

export default App
