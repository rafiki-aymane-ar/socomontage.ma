import React, { useRef, useState } from 'react';

const CustomVideoPlayer = ({ src, className = '', autoPlay = false, isModal = false, onClose }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(0.7);
    const [isMuted, setIsMuted] = useState(false);
    const [showMobileControls, setShowMobileControls] = useState(false);

    const togglePlay = () => {
        if (videoRef.current) {
            if (videoRef.current.paused) {
                videoRef.current.play();
                setIsPlaying(true);
            } else {
                videoRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
            setProgress(currentProgress);
        }
    };

    const handleProgressChange = (e) => {
        const newProgress = e.target.value;
        if (videoRef.current) {
            videoRef.current.currentTime = (newProgress / 100) * videoRef.current.duration;
            setProgress(newProgress);
        }
    };

    const handleVolumeChange = (e) => {
        const newVolume = parseFloat(e.target.value);
        setVolume(newVolume);
        if (videoRef.current) {
            videoRef.current.volume = newVolume;
            videoRef.current.muted = newVolume === 0;
            setIsMuted(newVolume === 0);
        }
    };

    const toggleMute = () => {
        if (videoRef.current) {
            const newMuteState = !isMuted;
            setIsMuted(newMuteState);
            videoRef.current.muted = newMuteState;
            if (newMuteState) {
                setVolume(0);
            } else {
                setVolume(0.7);
                videoRef.current.volume = 0.7;
            }
        }
    };

    const toggleMobileVideoControls = () => {
        setShowMobileControls(!showMobileControls);
    };

    return (
        <div className={`custom-video-wrapper ${className} ${isPlaying ? 'playing' : 'paused'} ${showMobileControls ? 'show-controls' : ''}`}>
            <video
                ref={videoRef}
                className={isModal ? 'modal-video' : 'history-video'}
                onTimeUpdate={handleTimeUpdate}
                onClick={isModal ? togglePlay : toggleMobileVideoControls}
                autoPlay={autoPlay}
                loop
                playsInline
            >
                <source src={src} type="video/mp4" />
            </video>

            <div className="video-overlay" onClick={togglePlay}>
                <div className="play-button-central">
                    {isPlaying ? (
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                    ) : (
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                    )}
                </div>
            </div>

            <div className="custom-controls">
                <button className="control-btn play-pause-btn" onClick={togglePlay}>
                    {isPlaying ? '⏸' : '▶'}
                </button>

                <div className="progress-container">
                    <input
                        type="range"
                        className="video-progress"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={handleProgressChange}
                    />
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
                </div>

                <div className="volume-controls">
                    <button className="control-btn mute-btn" onClick={toggleMute}>
                        {isMuted || volume === 0 ? '🔇' : '🔊'}
                    </button>
                    <div className="volume-slider-container">
                        <div className="volume-slider-track">
                            <input
                                type="range"
                                className="volume-slider"
                                min="0"
                                max="1"
                                step="0.1"
                                value={volume}
                                onChange={handleVolumeChange}
                            />
                            <div className="volume-bar-fill" style={{ height: `${volume * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                {isModal && (
                    <button className="control-btn expand-btn" onClick={onClose} title="Réduire">
                        <img src="/assets/shrink-icon.png" alt="Réduire" style={{ width: '20px', height: '20px', filter: 'invert(1)' }} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default CustomVideoPlayer;
