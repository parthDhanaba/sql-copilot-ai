import { useState } from "react";

export default function Layout() {
  const [mobileSidebar, setMobileSidebar] = useState(false);

  return (
    <>
      <Navbar onMenuClick={() => setMobileSidebar(true)} />
      
      <MobileSidebar 
        open={mobileSidebar} 
        onClose={() => setMobileSidebar(false)} 
      />
    </>
  );
}