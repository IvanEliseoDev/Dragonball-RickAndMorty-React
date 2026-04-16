import { useNavigate } from "react-router"

export const Nav = () => {

  const navigation = useNavigate()
  return (
    <div className="flex justify-start">
      <ul>
        <div className="flex justify-start items-center">
          <li>
            <button onClick={() => navigation("/")} className="cursor-pointer">home</button>
          </li>
        </div>
        <li>
          <button onClick={() => navigation("/dragonball")} className="cursor-pointer">dragonball</button>
        </li>
        <li>
          <button onClick={() => navigation("/rickandmorty")} className="cursor-pointer">rick and morty</button>
        </li>
      </ul>
    </div>
  )
}
