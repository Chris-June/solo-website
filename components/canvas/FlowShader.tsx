"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader } from "./shaders/fragmentShader";
import { vertexShader } from "./shaders/vertexShader";

export function FlowShader() {
    const mesh = useRef<THREE.Mesh>(null);
    const { mouse } = useThree();

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uMouse: { value: new THREE.Vector2(0, 0) },
            uColor1: { value: new THREE.Color("#f1f0ee") }, // Warm Clay White
            uColor2: { value: new THREE.Color("#dad7d2") }, // Studio Sand
            uAccent: { value: new THREE.Color("#c27d60") }, // Soft Terracotta
        }),
        []
    );

    useFrame((state) => {
        if (mesh.current && (mesh.current.material as THREE.ShaderMaterial).uniforms) {
            const material = mesh.current.material as THREE.ShaderMaterial;
            material.uniforms.uTime.value = state.clock.getElapsedTime();

            // Smoothler mouse tracking
            material.uniforms.uMouse.value.x += (mouse.x - material.uniforms.uMouse.value.x) * 0.05;
            material.uniforms.uMouse.value.y += (mouse.y - material.uniforms.uMouse.value.y) * 0.05;
        }
    });

    return (
        <mesh ref={mesh} scale={[5, 5, 1]}>
            <planeGeometry args={[1, 1, 32, 32]} />
            <shaderMaterial
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
                transparent={true}
            />
        </mesh>
    );
}
