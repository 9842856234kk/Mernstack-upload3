import { Children } from "react";
import { HiHome } from "react-icons/hi";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([]
{
    element: <mainlayout />,
        children: [
            {
                path:"/",
                element:<Home/>
            },
        ]
}