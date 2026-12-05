import { useState, useEffect } from "react";

function DetectorInactividad() {
  const [activo, setActivo] = useState(true);
 

  useEffect(() => {
   
    let timer:ReturnType<typeof setTimeout>
    
    function onMouseMove() {
        setActivo(true)
        clearTimeout(timer)
        timer =setTimeout(()=>{
            setActivo(false)
        }, 5000)
       }

    timer  = setTimeout(()=> {
        setActivo(false)
    }, 5000)

    window.addEventListener("mousemove", onMouseMove)

return () => {
  window.removeEventListener("mousemove", onMouseMove);
  clearTimeout(timer);
};

}, []);

  return (
    <>
      <p className={activo ? "text-green-500" : "text-red-500"}>
        {activo ? "Usuario activo" : "Usuario inactivo"}
      </p>
    </>
  );
}

export default function Detector() {
  return <DetectorInactividad />;
}
