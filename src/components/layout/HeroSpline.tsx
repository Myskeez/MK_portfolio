import '../../styles/spline.css';
import Spline from '@splinetool/react-spline';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import type {Mode} from "../../App.tsx";


type Props = {
    mode: Mode;
    style?: React.CSSProperties;
}

type SplineObject = {
    position: {x: number; y: number; z: number};
    rotation: {x: number; y: number; z: number};
}

type CubeData = {
    obj: SplineObject;
    startY: number;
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

function getScene(mode: Mode) {
    return mode === 'light'
        ? LIGHT_SCENE
        : DARK_SCENE;
}

export default function HeroSpline({ mode, style }: Props) {
    const [displayedScene, setDisplayedScene] = useState<string>(() => getScene(mode));
    const [isLoaded, setIsLoaded] = useState<boolean>(false);
    const [disablePointer, setDisablePointer] = useState<boolean>(false);

    const cubeRef = useRef<CubeData[]>([]);
    const sceneReadyRef = useRef<Boolean>(false);

    const applyScrollState = useCallback(() => {
        const triggerPoint = window.innerHeight * .2;

        setDisablePointer(window.scrollY > triggerPoint);

        if(!sceneReadyRef.current) return;

        const maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
        const rawProgress = Math.max(0, window.scrollY - triggerPoint);
        const progress = Math.min(rawProgress, maxScrollY);

        for(const cube of cubeRef.current) {
            cube.obj.position.y = cube.startY - progress * cube.moveSpeed;

            cube.obj.rotation.x = cube.startRotX + progress * cube.rotSpeedX;
            cube.obj.rotation.y = cube.startRotY + progress * cube.rotSpeedY;
            cube.obj.rotation.z = cube.startRotZ + progress * cube.rotSpeedZ;
        }
    }, []);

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
                obj,
                startY: obj.position.y,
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
            { name: "RedCube", moveSpeed: .06, rotSpeedX: .0025, rotSpeedY: .007, rotSpeedZ: -.004 },
            { name: "YellowCube", moveSpeed: .065, rotSpeedX: .008, rotSpeedY: -.005, rotSpeedZ: -.0025 },
            { name: "DarkblueCube", moveSpeed: .07, rotSpeedX: -.0025, rotSpeedY: .008, rotSpeedZ: .007 },
            { name: "LightblueCube", moveSpeed: .055, rotSpeedX: .005, rotSpeedY: -.0025, rotSpeedZ: .003 }
        ];

        const fullConfig = [
            ...baseCubesConfig(),
            ...specialConfig
        ];

        cubeRef.current = mapConfigToCubeData(spline, fullConfig);

        sceneReadyRef.current = true;

        requestAnimationFrame(() => {
            applyScrollState();
            setIsLoaded(true)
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
