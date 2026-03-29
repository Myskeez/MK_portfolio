import '../../styles/spline.css';
import Spline from '@splinetool/react-spline';
import { useEffect, useState } from 'react';
import type {Mode} from "../../App.tsx";


type Props = {
    mode: Mode;
}

const LIGHT_SCENE = "https://prod.spline.design/hsePmLDDVoZda9ro/scene.splinecode"
const DARK_SCENE = "https://prod.spline.design/4F1dgUOdWAA2YlKj/scene.splinecode"

function getScene(mode: Mode) {
    return mode === 'light'
        ? LIGHT_SCENE
        : DARK_SCENE;
}

export default function HeroSpline({ mode }: Props) {
    const [displayedScene, setDisplayedScene] = useState<string>(() => getScene(mode));
    const [isLoaded, setIsLoaded] = useState<boolean>(false);

    useEffect(() => {
        const nxtScene = getScene(mode);

        setIsLoaded(false);

        if(nxtScene !== displayedScene) {
            setDisplayedScene(nxtScene);
        }
    }, [mode, displayedScene]);

    function handleLoad() {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setIsLoaded(true)
            })
        })
    }


    return (
        <div className={`splineGrid ${isLoaded ? "is-visible" : ""}`} >
            <Spline
                scene={displayedScene}
                key={displayedScene}
                onLoad={handleLoad}
            />
        </div>
    )
}
