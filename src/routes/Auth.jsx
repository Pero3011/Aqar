import { Routes,Route } from "react-router-dom";
import AuthPage from "../features/auth/pages/AuthPage";

function Auth()
{
    return (
        <Routes>
            <Route path="/auth" element={<AuthPage/>} />
        </Routes>
    )
}

export default Auth;