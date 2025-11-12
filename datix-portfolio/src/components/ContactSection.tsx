import { Text, RoundedBox } from '@react-three/drei';
import { companyInfo } from '../data/projects';

interface ContactSectionProps {
  position: [number, number, number];
}

export function ContactSection({ position }: ContactSectionProps) {
  return (
    <group position={position}>
      {/* Background pedestal */}
      <RoundedBox args={[8, 6, 0.2]} radius={0.2} smoothness={4}>
        <meshPhysicalMaterial
          color="#1e293b"
          transparent
          opacity={0.8}
          roughness={0.2}
          metalness={0.3}
        />
      </RoundedBox>

      {/* Mission statement */}
      <Text
        position={[0, 2, 0.2]}
        fontSize={0.4}
        color="#3b82f6"
        anchorX="center"
        anchorY="middle"
        maxWidth={7}
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
        fontWeight={700}
        lineHeight={1.3}
      >
        {companyInfo.mission}
      </Text>

      {/* Contact info */}
      <Text
        position={[0, 0.5, 0.2]}
        fontSize={0.25}
        color="#e2e8f0"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        Contact Us
      </Text>

      <Text
        position={[0, -0.2, 0.2]}
        fontSize={0.2}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {companyInfo.email}
      </Text>

      <Text
        position={[0, -0.7, 0.2]}
        fontSize={0.2}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {companyInfo.phone}
      </Text>

      <Text
        position={[0, -1.2, 0.2]}
        fontSize={0.2}
        color="#94a3b8"
        anchorX="center"
        anchorY="middle"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        {companyInfo.website}
      </Text>

      {/* Ambient light for the section */}
      <pointLight position={[0, 0, 2]} intensity={1} distance={10} color="#3b82f6" />
    </group>
  );
}
