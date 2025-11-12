import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { Logo } from './Logo';
import { ProjectZone } from './ProjectZone';
import { ContactSection } from './ContactSection';
import { Particles } from './Particles';
import { projects, Project } from '../data/projects';

export function Scene() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showWelcome, setShowWelcome] = useState(true);

  const webProjects = projects.filter(p => p.category === 'web');
  const dataProjects = projects.filter(p => p.category === 'data');
  const marketingProjects = projects.filter(p => p.category === 'marketing');

  const handleLogoClick = () => {
    setShowWelcome(false);
  };

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#3b82f6" />
        
        {/* Environment for reflections */}
        <Environment preset="city" />

        {/* Particles effect */}
        <Particles count={150} />

        {/* Logo at entrance */}
        {showWelcome && (
          <Logo position={[0, 0, 0]} onClick={handleLogoClick} />
        )}

        {/* Project zones */}
        {!showWelcome && (
          <>
            <ProjectZone
              title="Website Creation"
              projects={webProjects}
              position={[-12, 0, 0]}
              onProjectClick={handleProjectClick}
            />
            
            <ProjectZone
              title="Data Management"
              projects={dataProjects}
              position={[0, 0, 0]}
              onProjectClick={handleProjectClick}
            />
            
            <ProjectZone
              title="Digital Marketing"
              projects={marketingProjects}
              position={[12, 0, 0]}
              onProjectClick={handleProjectClick}
            />

            {/* Contact section */}
            <ContactSection position={[0, -10, 0]} />
          </>
        )}

        {/* Camera controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>

      {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-8 pointer-events-none">
        <div className="text-white">
          <h1 className="text-4xl font-bold mb-2">Datix Portfolio</h1>
          <p className="text-gray-300">
            {showWelcome 
              ? 'Click the logo to explore our projects' 
              : 'Navigate with mouse • Click panels for details'}
          </p>
        </div>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center pointer-events-auto">
          <div className="bg-white rounded-lg p-8 max-w-2xl mx-4">
            <h2 className="text-3xl font-bold mb-4" style={{ color: selectedProject.color }}>
              {selectedProject.title}
            </h2>
            <p className="text-gray-700 mb-6 text-lg">
              {selectedProject.description}
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition"
              >
                Close
              </button>
              <button
                className="px-6 py-2 text-white rounded-lg hover:opacity-90 transition"
                style={{ backgroundColor: selectedProject.color }}
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
