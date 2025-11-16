import { useEffect, useState } from "react";
import BalloonMap from "./BalloonMap";
import BalloonAnalysis from "./BalloonAnalysis";

export default function BalloonMarker(){
    const [balloonLoc, setBalloonLoc] = useState([]);
    const [currentBalloon, setCurrentBalloon] = useState(1);


const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    useEffect(()=>{
        fetchBalloonLocations(currentBalloon);
    }, [currentBalloon])


    const handlePrevious = ()=>{
        if (currentBalloon>0){ setCurrentBalloon(currentBalloon-1);}
    }

    const handleNext = ()=>{
        if (currentBalloon<23){setCurrentBalloon(currentBalloon+1);}
    }

    const fetchBalloonLocations = async (hour)=>{
        let url = (hour<10)?`${API_URL}/api/balloons/0${hour}`:
        `http://localhost:3001/api/balloons/${hour}`;
        const res = await fetch(url);
        const data = await res.json();
        

        const balloons = data.map((balloon, idx) => ({
            id: idx,
            lat: balloon[0],
            lon: balloon[1],
            altitude: balloon[2]
        }));

        
        
        setBalloonLoc(balloons);
    }

    return (
        <div>
            <button onClick={handlePrevious}>Prev</button>
          <div style={{padding: "1rem"}}>{currentBalloon}</div> 
            <button onClick={handleNext}>Next</button>
            <h2>Balloon Tracker ({balloonLoc.length} balloons)</h2>
            <BalloonMap balloons={balloonLoc} />
            <BalloonAnalysis />
            
        </div>
    );
}