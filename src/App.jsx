import { useEffect, useState } from "react"


function App() {

  const api_url = 'https://lanciweb.github.io/demo/api/actors/'
  const [actors, setActors] = useState([])

  useEffect(() => {

    fetch(api_url)
      .then(response => response.json())
      .then(data => {

        console.log(data);
        setActors(data)

      })
  }, [])

  return (
    <>
      <h1 className="text-center">Actor list</h1>
      <section>
        <div className="div container">
          <div className="div row row-cols-1 row-cols-sm-4 g-4">
            {actors.map(actor => (
              <div className="div col" key={actor.id}>
                <div className="div card">
                  <div className="div card-header fw-bold bg-primary">{actor.name}</div>
                  <div className="div card-body bg-body-secondary">
                    <div>
                      <img src={actor.image} className="img-fluid rounded mt-1" />
                    </div>
                    <div className="fw-medium">
                      {actor.birth_year}
                      <span className="p-2">{actor.nationality}</span>
                    </div>
                    <div className="mt-2">
                      {actor.biography}
                    </div>
                  </div>
                  <div className="div card-footer bg-warning-subtle">
                    {actor.awards}
                  </div>
                </div>
              </div>
            )
            )}
          </div>
        </div>
      </section>


    </>
  )
}

export default App
