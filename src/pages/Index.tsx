import { Canvas } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { ParticleSphere } from "@/components/ui/cosmos-3d-orbit-gallery"
import { Suspense } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"

import { allMediaFiles } from "@/mediaFiles"

const pexelsImages = allMediaFiles.sort(() => Math.random() - 0.5).slice(0, 16);
function LoadingFallback() {
  return (
    <mesh>
      <sphereGeometry args={[0.5, 16, 16]} />
      <meshBasicMaterial color="#d4a853" wireframe />
    </mesh>
  )
}

const Index = () => {
  return (
    <div className="w-full h-[100dvh] bg-background relative overflow-hidden">
      {/* Hero text overlay */}
      <div className="fixed top-16 md:top-20 left-0 right-0 z-10 p-4 md:p-6 pointer-events-none">
        <h1 className="max-w-[750px] mx-auto text-foreground text-center font-instrument-serif px-4 md:px-6 text-4xl md:text-6xl text-balance tracking-tight font-normal leading-tight">
          Happy Birthday, fruityy! 💖
        </h1>
        <p className="mt-4 md:mt-6 text-foreground/90 max-w-[800px] mx-auto text-center font-instrument-serif text-base md:text-xl px-4 text-balance leading-relaxed">
          I’m so grateful to have you in my life—you mean everything to me. I’ll always be there for you, supporting and protecting you no matter what. You’re not just my sister, you’re my strength and happiness. Thank you for being my forever safe place. You are not just my sister, you are my strength and my happiness. Thank you for being my sister, my best friend, and my forever safe place. Always there for youu!
        </p>
        <p className="mt-4 md:mt-6 text-foreground/80 text-center font-instrument-serif text-xl md:text-3xl font-medium px-4">
          Happy 18 🫶🎂✨
        </p>
      </div>

      {/* Next button */}
      <Link
        to="/gallery"
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-20 flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-foreground/10 backdrop-blur-sm border border-foreground/20 rounded-full text-foreground hover:bg-foreground/20 transition-colors font-instrument-serif text-base md:text-lg"
      >
        Next
        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
      </Link>

      {/* 3D Canvas */}
      <Canvas camera={{ position: [-10, 1.5, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <Suspense fallback={<LoadingFallback />}>
          <ParticleSphere images={pexelsImages} />
        </Suspense>
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      </Canvas>

    </div>
  )
}

export default Index
