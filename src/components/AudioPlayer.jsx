import React, { useRef, useState } from "react";
import styles from './AudioPlayer.module.css';
import coverArt from "../assets/you like zamay.jpg";


const AudioPlayer = (props) => {

    // играет или нет
    const [isPlaying, setIsPlaying] = useState(false);

    //для аудио компонента
    const audioPlayer = useRef();

    const togglePlayPause = () => {
        const prevVal = isPlaying;
        setIsPlaying(!prevVal);
        !prevVal ?
            audioPlayer.current.play()
            : audioPlayer.current.pause();
    }



    return <>
        <audio ref={audioPlayer} className={styles.audioHTML} src={props.audioFile} type="audio/mp3" controls preload="metadata"></audio>
        <div className={styles.playerWrapper}>
            <div className={styles.coverArtWrapper}>
                <button className={styles.coverArtButton} onClick={togglePlayPause}>
                    {isPlaying ? "OSTANOVIT'" : "IGRAT'"}
                </button>
                <img src={coverArt} className={styles.coverArtImg}/>
            </div>
            <div className={styles.playerVolume}></div>
            <input type="range" className={styles.playerTimeline}></input>
            <div className={styles.playerTimer}>0:00</div>
        </div>
    </>
}

export default AudioPlayer;