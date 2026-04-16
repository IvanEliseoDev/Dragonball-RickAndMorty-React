import { RouterProvider } from "react-router"
import { router } from "./routes/RouteApp"

export const PracticeApp = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}
