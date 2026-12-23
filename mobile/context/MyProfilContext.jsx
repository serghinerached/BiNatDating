import { createContext, useContext, useState } from "react";

const MyProfilContext = createContext(null);

export const MyProfilProvider = ({ children }) => {
  const [myProfil, setMyProfil] = useState(null);

  // profils modifiés pendant la session (clé = id du profil)
  const [profilsMaj, setProfilsMaj] = useState({});
  const majProfil = (p) => setProfilsMaj((prev) => ({ ...prev, [p.id]: p }));
  const resetProfilsMaj = () => setProfilsMaj({});

  return (
    <MyProfilContext.Provider
      value={{ myProfil, setMyProfil, profilsMaj, majProfil, resetProfilsMaj }}
    >
      {children}
    </MyProfilContext.Provider>
  );
};

export const useMyProfil = () => useContext(MyProfilContext);