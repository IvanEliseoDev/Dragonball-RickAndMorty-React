import { createBrowserRouter } from "react-router";
import { HomePage } from "../pages/HomePage";
import { GlobalLayout } from "../layout/GlobalLayout";
import { DragonballPage } from "../pages/DragonballPage";
import { RickAndMortyPage } from "../pages/RickAndMortyPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <GlobalLayout />,
        children: [
            {
                index: true,
                element: <HomePage/>
            },
            {
                path: "dragonball",
                element: <DragonballPage /> 
            },
            {
                path: "rickandmorty",
                element: <RickAndMortyPage />
            }
        ]
    }

])