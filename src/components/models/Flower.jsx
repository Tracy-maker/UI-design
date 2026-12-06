import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import {useFrame} from "@react-three/fiber";
import scene from "../../assets/3d/blooming_hibiscus_time-lapse_animation.glb";

const Flower = ({ currentAnimation, paused, replay, controls, ...props }) => {
  const group = useRef();
  const pivot=useRef();
  useFrame(()=>{if(pivot.current&&controls){pivot.current.rotation.y=controls.current.turn;pivot.current.rotation.x=controls.current.tilt}});
  const { nodes, materials, animations } = useGLTF(scene);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    if (actions) {
      const actionNames = Object.keys(actions);
      const action = actions[currentAnimation] || actions[actionNames[0]];
      if (action) {
        action.reset().setEffectiveWeight(1).setLoop(THREE.LoopRepeat, Infinity).play();
        action.timeScale=paused?0:0.65
        return () => {
          action.stop();
        };
      } else {
        console.warn(`Animation "${currentAnimation}" not found.`);
      }
    }
  }, [actions, currentAnimation, animations, replay]);

  useEffect(()=>{
    const action=actions[currentAnimation]||Object.values(actions).find(Boolean);
    if(action)action.timeScale=paused?0:0.2;
  },[actions,currentAnimation,paused,replay]);

  return (
    <group ref={pivot}><group
      ref={group}
      {...props}
      dispose={null}
      position={[0, 0, 0]}
      rotation={[0, 5, 0]}
      scale={[0.006, 0.005, 0.007]}
    >
      <group name="Sketchfab_Scene">
        <group name="Sketchfab_model" rotation={[-Math.PI / 2, 0, 0]} scale={1}>
          <group name="1f9a0dad8b6c474bac9c43640e25bfcdfbx" rotation={[Math.PI / 2, 0, 0]}>
            <group name="Object_2">
              <group name="RootNode">
                <group
                  name="Light"
                  position={[271.143, -267.769, 233.056]}
                  rotation={[2.042, 0.746, -2.035]}
                  scale={100}
                >
                  <group name="Object_5" rotation={[Math.PI / 2, 0, 0]}>
                    <group name="Object_6" />
                  </group>
                </group>
                <group
                  name="Camera"
                  position={[1249.566, 294.225, -1676.617]}
                  rotation={[Math.PI, -0.952, 2.946]}
                  scale={100}
                >
                  <group name="Object_8" />
                </group>
                <group name="Petale" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                <group name="ArmaturePetale" rotation={[-Math.PI / 2, 0, 0]} scale={100}>
                  <group name="Object_11">
                    <primitive object={nodes._rootJoint} />
                    <skinnedMesh
                      name="Object_14"
                      geometry={nodes.Object_14.geometry}
                      material={materials.Petale}
                      skeleton={nodes.Object_14.skeleton}
                    />
                    <skinnedMesh
                      name="Object_15"
                      geometry={nodes.Object_15.geometry}
                      material={materials.Petale}
                      skeleton={nodes.Object_15.skeleton}
                    />
                    <skinnedMesh
                      name="Object_16"
                      geometry={nodes.Object_16.geometry}
                      material={materials.tigeBoulette}
                      skeleton={nodes.Object_16.skeleton}
                    />
                    <skinnedMesh
                      name="Object_17"
                      geometry={nodes.Object_17.geometry}
                      material={materials.Boulette}
                      skeleton={nodes.Object_17.skeleton}
                    />
                    <skinnedMesh
                      name="Object_18"
                      geometry={nodes.Object_18.geometry}
                      material={materials.Pistil}
                      skeleton={nodes.Object_18.skeleton}
                    />
                    <skinnedMesh
                      name="Object_19"
                      geometry={nodes.Object_19.geometry}
                      material={materials.Yellow}
                      skeleton={nodes.Object_19.skeleton}
                    />
                    <skinnedMesh
                      name="Object_20"
                      geometry={nodes.Object_20.geometry}
                      material={materials.Sepale}
                      skeleton={nodes.Object_20.skeleton}
                    />
                    <skinnedMesh
                      name="Object_21"
                      geometry={nodes.Object_21.geometry}
                      material={materials.stick}
                      skeleton={nodes.Object_21.skeleton}
                    />
                    <skinnedMesh
                      name="Object_22"
                      geometry={nodes.Object_22.geometry}
                      material={materials.Leaf}
                      skeleton={nodes.Object_22.skeleton}
                    />
                    <skinnedMesh
                      name="Object_23"
                      geometry={nodes.Object_23.geometry}
                      material={materials.material}
                      skeleton={nodes.Object_23.skeleton}
                    />
                    <skinnedMesh
                      name="Object_24"
                      geometry={nodes.Object_24.geometry}
                      material={materials.Dirt}
                      skeleton={nodes.Object_24.skeleton}
                    />
                    <group name="Object_13" rotation={[-Math.PI / 2, 0, 0]} scale={100} />
                  </group>
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group></group>
  );
};

export default Flower;
