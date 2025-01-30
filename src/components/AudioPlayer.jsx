import React, { useRef, useState, useEffect } from "react";
import styles from './AudioPlayer.module.css';
import coverArt from "../assets/you like zamay.jpg";


const AudioPlayer = (props) => {

    // играет или нет
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    //для аудио компонента
    const audioPlayer = useRef();
    const playerTimeline = useRef();
    const animationRef = useRef();


    const togglePlayPause = () => {
        const prevVal = isPlaying;
        setIsPlaying(!prevVal);
        if(!prevVal) {
            audioPlayer.current.play();
            animationRef.current = requestAnimationFrame(whilePlaying);
        }
        else{
            audioPlayer.current.pause();
            cancelAnimationFrame(animationRef.current);
        }
    }

    const updatePlayerCurrentTime = () => {
        playerTimeline.current.style.setProperty("--seek-before-width", `${playerTimeline.current.value / duration * 100}%`)
        setCurrentTime(playerTimeline.current.value);
    }

    const whilePlaying = () => {
        playerTimeline.current.value = audioPlayer.current.currentTime;
        updatePlayerCurrentTime();
        animationRef.current = requestAnimationFrame(whilePlaying);
    }
    const changeRange = () => {
        audioPlayer.current.currentTime = playerTimeline.current.value;
        updatePlayerCurrentTime();
    }

    const getFormatedTime = (seconds) => {
        let minutes = Math.floor(seconds / 60);
        let secs = Math.floor(seconds) % 60;
        secs = secs < 10 ? `0${secs}` : secs;
        return `${minutes}:${secs}`;
    }

    useEffect(() => {
        const playtime = audioPlayer.current.duration;
        setDuration(playtime);
        playerTimeline.current.max = playtime;
    }, [audioPlayer?.current?.loadedmetadata, audioPlayer?.current?.readyState])




    return <>
        {/* аудио */}
        <audio ref={audioPlayer} className={styles.audioHTML} src={props.audioFile} type="audio/mp3" controls preload="metadata"></audio>
        {/* враппер */}
        <div className={styles.playerWrapper}>
            {/* обложка плюс кнопка проигрывания */}
            <div className={styles.coverArtWrapper}>
                {/* кнопка проигрывания */}
                <button className={styles.coverArtButton} onClick={togglePlayPause}>
                    {isPlaying ? "OSTANOVIT'" : "IGRAT'"}
                </button>
                {/* обложка */}
                <img src={coverArt} className={styles.coverArtImg}/>
            </div>
            {/* чтоб хуярило по ушам */}
            <div className={styles.playerVolume}></div>
            {/* шкала проигрывания работает */}
            <input ref={playerTimeline} defaultValue="0" type="range" className={styles.playerTimeline} onChange={changeRange}></input>
            {/* ну бля сколько */}
            <div className={styles.playerTimer}>
                <span>{getFormatedTime(parseFloat(currentTime))}</span>
            </div>
        </div>
    </>
}

export default AudioPlayer;