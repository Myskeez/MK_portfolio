import '../../styles/spline.css';
import Spline from '@splinetool/react-spline';
import type {Mode} from "../../App.tsx";


type Props = {
    mode: Mode;
}

export default function HeroSpline({ mode }: Props) {
    const splineScene =
        mode === "light"
            ? "https://prod.spline.design/hsePmLDDVoZda9ro/scene.splinecode"
            : "https://prod.spline.design/4F1dgUOdWAA2YlKj/scene.splinecode"


    return (
        <div className='splineGrid'>
            <Spline scene={splineScene} />
        </div>
    )
}
