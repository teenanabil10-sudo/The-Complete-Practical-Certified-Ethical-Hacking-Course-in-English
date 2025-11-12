import { Text } from '@react-three/drei';
import { ProjectPanel } from './ProjectPanel';
import { Project } from '../data/projects';

interface ProjectZoneProps {
  title: string;
  projects: Project[];
  position: [number, number, number];
  onProjectClick?: (project: Project) => void;
}

export function ProjectZone({ title, projects, position, onProjectClick }: ProjectZoneProps) {
  return (
    <group position={position}>
      {/* Zone title */}
      <Text
        position={[0, 3, 0]}
        fontSize={0.6}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
      >
        {title}
      </Text>

      {/* Project panels in a grid */}
      {projects.map((project, index) => {
        const row = Math.floor(index / 2);
        const col = index % 2;
        const x = (col - 0.5) * 4;
        const y = -row * 2.5;
        
        return (
          <ProjectPanel
            key={project.id}
            project={project}
            position={[x, y, 0]}
            onClick={onProjectClick}
          />
        );
      })}
    </group>
  );
}
