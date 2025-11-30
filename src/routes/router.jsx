import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import HomePage from "../pages/Homepage/HomePage";
import AllProductsPage from "../pages/AllProductsPage/AllProductsPage";
import MyProductPage from "../pages/MyProductPage/MyProductPage";
import LoginPage from "../pages/LoginPage/LoginPage";
import RegisterPage from "../pages/RegisterPage/RegisterPage";
import PrivateRoute from "../provider/PrivateRoute";
import Product from './../components/Product/Product';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            { index: true, Component: HomePage },
            {
                path: "/allproduct",
                Component: AllProductsPage,
                loader: () => fetch("https://fakestoreapi.com/products"),
                hydrateFallbackElement: <p>Loading...</p>
            },
            {
                path: '/product/:id',
                element: <PrivateRoute><Product></Product></PrivateRoute>,
                loader: ({ params }) => fetch(`https://fakestoreapi.com/products/${params.id}`),
                hydrateFallbackElement: <p>Loading...</p>
            },
            { path: "/myproduct", Component: MyProductPage },
            {
                path: "/login",
                Component: LoginPage
            },
            {
                path: "/register",
                Component: RegisterPage
            },
        ]
    },

    {
        path: "/*",
        element: <h2>error</h2>
    }
]);
