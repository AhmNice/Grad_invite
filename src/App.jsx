
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import { RouterProvider } from "react-router-dom";
import InvitationPage from "./InvitationPage";
export default function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/:name" element={<InvitationPage />} />
    )
  )
  return (
    <RouterProvider router={router}/>

  )
}