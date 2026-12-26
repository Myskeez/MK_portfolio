import '../../styles/spline.css';
import Spline from '@splinetool/react-spline';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import type {Mode} from "../../App.tsx";
import type { Application } from '@splinetool/runtime';


type Props = {
    mode: Mode;
    style?: React.CSSProperties;
    scrollTrackRef: React.RefObject<HTMLDivElement | null>;
    aboutTransition: (visible: boolean) => void;
}

type SplineObject = {
    position: {x: number; y: number; z: number};
    rotation: {x: number; y: number; z: number};
    scale: {x: number; y: number; z: number};
}

type CubeData = {
    obj: SplineObject;
    name: string;
    startY: number;
    startScale: {x: number; y: number; z: number};
    startRotX: number;
    startRotY: number;
    startRotZ: number;
    moveSpeed: number;
    rotSpeedX: number;
    rotSpeedY: number;
    rotSpeedZ: number;
}

type CubeConfig = {
    name: string;
    moveSpeed: number;
    rotSpeedX: number;
    rotSpeedY: number;
    rotSpeedZ: number;
}


const LIGHT_SCENE = "https://prod.spline.design/hsePmLDDVoZda9ro/scene.splinecode"
const DARK_SCENE = "https://prod.spline.design/4F1dgUOdWAA2YlKj/scene.splinecode"

const FOCUS_CUBE_NAME = "Light2Cube";

function getScene(mode: Mode) {
    return mode === 'light'
        ? LIGHT_SCENE
        : DARK_SCENE;
}

export default function HeroSpline({ mode, style, scrollTrackRef, aboutTransition }: Props) {
    const [displayedScene, setDisplayedScene] = useState<string>(() => getScene(mode));
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const [disablePointer, setDisablePointer] = useState<boolean>(false);

    const cubeRef = useRef<CubeData[]>([]);
    const sceneReadyRef = useRef<Boolean>(false);
    const sceneRef = useRef<Application | null>(null);
    const fullAboutTransitionHandled = useRef<Boolean>(false);

    const applyScrollState = useCallback(() => {
        const triggerPoint = window.innerHeight * .2;

        setDisablePointer(window.scrollY > triggerPoint);

        const scrollTrack = scrollTrackRef.current;
        if (!scrollTrack) return;

        const bounds = scrollTrack.getBoundingClientRect();
        const scrollDistance = Math.max(1, bounds.height - window.innerHeight);
        const heroProgress = Math.min(1, Math.max(0, -bounds.top / scrollDistance));

        scrollTrack.dataset.heroProgress = heroProgress.toFixed(2);

        if(!sceneReadyRef.current) return;

        const fallStart = 0.03;
        const fallEnd = 0.65;

        const fallProgress = Math.min(
            1,
            Math.max(0, (heroProgress - fallStart) / (fallEnd - fallStart))
        );

        const fallMotionRange = 800;
        const progress = fallProgress * fallMotionRange;

        const focusStopAt = 0.7;
        const focusStopMotion = fallMotionRange * focusStopAt;

        const alignStart = fallStart + (fallEnd - fallStart) * focusStopAt;
        const alignEnd = fallEnd;
        const alignProgress = Math.min(
            1,
            Math.max(0, (heroProgress - alignStart) / (alignEnd - alignStart))
        );

        const growStart = alignEnd;
        const growEnd = 0.95;
        const growProgress = Math.min(
            1,
            Math.max(0, (heroProgress - growStart) / (growEnd - growStart))
        );
        aboutTransition(growProgress >= .85);
        const colorChangePercent = growProgress * 100;
        if(colorChangePercent < 100 || !fullAboutTransitionHandled.current) {
            sceneRef.current?.setVariable("cubeFlatOpacity", growProgress * 100);
        }

        const endScaleMultiplier = 20;
        const scaleMultiplier = 1 + (endScaleMultiplier - 1) * growProgress;

        const targetRotation = { x: 0, y: 0, z: 0 };

        if(growProgress < 1 || !fullAboutTransitionHandled.current) {
            for(const cube of cubeRef.current) {
                const isFocusCube = cube.name == FOCUS_CUBE_NAME;
                const cubeProgress = isFocusCube 
                    ? Math.min(progress, focusStopMotion)
                    : progress;

                const positionProgress = isFocusCube
                    ? cubeProgress
                    : cubeProgress * (1 + fallProgress ** 2);

                cube.obj.position.y = cube.startY - positionProgress * cube.moveSpeed;

                const x = cube.startRotX + cubeProgress * cube.rotSpeedX;
                const y = cube.startRotX + cubeProgress * cube.rotSpeedY;
                const z = cube.startRotX + cubeProgress * cube.rotSpeedZ;
                const align = isFocusCube ? alignProgress : 0;

                cube.obj.rotation.x = x + (targetRotation.x - x) * align;
                cube.obj.rotation.y = y + (targetRotation.y - y) * align;
                cube.obj.rotation.z = z + (targetRotation.z - z) * align;

                if (isFocusCube) {
                    cube.obj.scale.x = cube.startScale.x * scaleMultiplier;
                    cube.obj.scale.y = cube.startScale.y * scaleMultiplier;
                    cube.obj.scale.z = cube.startScale.z * scaleMultiplier;
                }
            }
        }

        fullAboutTransitionHandled.current = growProgress >= 1;
        
    }, [scrollTrackRef, aboutTransition]);

    useEffect(() => {
        cubeRef.current = [];
        sceneReadyRef.current = false;
        setIsLoaded(false);
        setDisplayedScene(getScene(mode));
    }, [mode]);

    useEffect(() => {
        const onScroll = () => applyScrollState();

        applyScrollState();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, [applyScrollState]);

    function baseCubesConfig(): CubeConfig[] {
        const cubesIdx: number[] = [];
        const notIdx = [2, 15, 26, 33];

        for (let i = 1; i < 37; i += 1) {
            if(!notIdx.includes(i)) cubesIdx.push(i)
        };

        return cubesIdx.map((idx) => (
            {
                name: `Cube ${idx}`,
                moveSpeed: -.75,
                rotSpeedX: 0,
                rotSpeedY: 0,
                rotSpeedZ: 0
            }
        ));
    }

    function mapConfigToCubeData(spline:any, config: CubeConfig[]): CubeData[] {
        return config.map((item) => {
            const obj = spline.findObjectByName(item.name);
            if(!obj) {
                console.log(`Object not found: ${item.name}`);
                return null;
            };

            return {
                name: item.name,
                obj,
                startY: obj.position.y,
                startScale: {
                    x: obj.scale.x,
                    y: obj.scale.y,
                    z: obj.scale.z,
                },
                startRotX: obj.rotation.x,
                startRotY: obj.rotation.y,
                startRotZ: obj.rotation.z,
                moveSpeed: item.moveSpeed,
                rotSpeedX: item.rotSpeedX,
                rotSpeedY: item.rotSpeedY,
                rotSpeedZ: item.rotSpeedZ,
            };
        }).filter((cube): cube is CubeData => cube !== null);
    }

    function onLoad(spline:any) {
        const specialConfig: CubeConfig[] = [
            { name: "Dark1Cube", moveSpeed: 1, rotSpeedX: .0025, rotSpeedY: .007, rotSpeedZ: -.004 },
            { name: "Light1Cube", moveSpeed: .4, rotSpeedX: .008, rotSpeedY: -.005, rotSpeedZ: -.0025 },
            { name: "Dark2Cube", moveSpeed: .6, rotSpeedX: -.0025, rotSpeedY: .008, rotSpeedZ: .007 },
            { name: "Light2Cube", moveSpeed: .25, rotSpeedX: .005, rotSpeedY: -.0025, rotSpeedZ: .003 }
        ];

        const fullConfig = [
            ...baseCubesConfig(),
            ...specialConfig
        ];

        cubeRef.current = mapConfigToCubeData(spline, fullConfig);

        sceneReadyRef.current = true;

        fullAboutTransitionHandled.current = false;

        sceneRef.current = spline;

        requestAnimationFrame(() => {
            applyScrollState();
            setIsLoaded(true);
        });
    }


    return (
        <div className="heroSpline">
            <div className={`splineGrid ${isLoaded ? "is-visible" : ""} ${disablePointer ? "no-pointer" : ""}`}
                 style={style}
            >
                <Spline
                    scene={displayedScene}
                    // key={displayedScene}
                    onLoad={onLoad}
                />
            </div>
        </div>

    )
}
