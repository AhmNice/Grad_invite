
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import InvitationPage from "./InvitationPage";
import Layout from "./main/Layout";
export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route element={<Layout />}>
        <Route path="/:name" element={<InvitationPage />} />
      <Route index element={<InvitationPage />} />
      </Route>
    )
  )
  return (
    <RouterProvider router={router}/>

  )
}