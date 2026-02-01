// import { BrowserRouter as Router } from "react-router-dom";
// import AppRoute from "./Route";
// import { useEffect, useState } from "react";
// import AppLoader from "./components/AppLoader";
// import Button from "./components/Button";

// function App() {
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     setTimeout(() => setLoading(false), 1500);
//   }, []);

//   if (loading) return <AppLoader />;
//   return (
//     <>
//       <Button />
//       <AppRoute />
//     </>
//   );
// }

// export default App;

import {
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from "@clerk/clerk-react";

function App() {
  return (
    <header>
      <SignedOut>
        <SignInButton mode="modal" />
      </SignedOut>
      <SignedIn>
        <UserButton />
      </SignedIn>
    </header>
  );
}

export default App;
