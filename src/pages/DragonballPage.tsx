import { useEffect, useState } from "react"
import type { DragonBallInterface, Item } from "../interface/dragonball/dragonball.interface"
import { DragonBallCard } from "../components/DragonBallCard"

export const DragonballPage = () => {
  const ApiUrl = "https://dragonball-api.com/api/characters"
  const [characters, setcharacters] = useState<Item[]>([])
  const [loading, setloading] = useState(true)
  const fetchCharacters = async() => {
    try{
      const response = await fetch(ApiUrl)
      const data:DragonBallInterface = await response.json()
      setcharacters(Array.isArray(data.items) ? data.items : [])
    }catch(error){
      console.log("Error Fetching Characters", error)
      return
    }finally{
      setloading(false)
    }
  }
  useEffect(() => {
    fetchCharacters()
  }, [])
  
  return (
    <div>
      <h1 className="text-center text-2xl">Personajes</h1>
      {
        loading ? ( <a className="text-center"> Cargando....</a>) :  (<div className="grid gird-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
          {characters.map((character => (
            <DragonBallCard key={character.id} character={character}/>
          )))}
        </div>)
      }
    </div>
  )
}
