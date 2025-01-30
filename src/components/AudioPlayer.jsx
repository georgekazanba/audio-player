import React, { useRef, useState, useEffect } from "react";
import styles from './AudioPlayer.module.css';
import coverArt from "../assets/you like zamay.jpg";


const AudioPlayer = (props) => {

    // играет или нет
    const [isPlaying, setIsPlaying] = useState(false);
    // длина трека
    const [duration, setDuration] = useState(0);
    // время
    const [currentTime, setCurrentTime] = useState(0);

    //DOM элементы
    const audioPlayer = useRef();
    const playerTimeline = useRef();
    const animationRef = useRef();
    const playerVolume = useRef();

    // возобновление-пауза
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

    // обновление таймкода
    const updatePlayerCurrentTime = () => {
        playerTimeline.current.style.setProperty("--seek-before-width", `${playerTimeline.current.value / duration * 100 + 1}%`)
        setCurrentTime(playerTimeline.current.value);
    }
    // обновление громкости
    const updateVolumeTrack = () => {
        playerVolume.current.style.setProperty("--seek-before-height", `${playerVolume.current.value}%`)
    }

    // обновление таймлайна при проигрывании
    const whilePlaying = () => {
        playerTimeline.current.value = audioPlayer.current.currentTime;
        updatePlayerCurrentTime();
        animationRef.current = requestAnimationFrame(whilePlaying);
    }
    // обновление проигрывания при изменении таймлайна
    const changeRange = () => {
        audioPlayer.current.currentTime = playerTimeline.current.value;
        updatePlayerCurrentTime();
    }

    // обновление громкости при изменении ползунка громкости
    const changeVolume = () => {
        audioPlayer.current.volume = playerVolume.current.value / 100;
        updateVolumeTrack();
    }

    // отформатированное время
    const getFormatedTime = (seconds) => {
        let minutes = Math.floor(seconds / 60);
        let secs = Math.floor(seconds) % 60;
        secs = secs < 10 ? `0${secs}` : secs;
        return `${minutes}:${secs}`;
    }

    useEffect(() => {
        const playtime = audioPlayer.current.duration;
        setDuration(playtime);
        playerTimeline.current.max = Math.floor(playtime);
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
            <input ref={playerVolume} defaultValue="100" type="range" className={styles.playerVolume} onChange={changeVolume}></input>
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