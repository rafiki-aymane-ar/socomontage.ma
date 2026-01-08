import React from 'react';
import CustomVideoPlayer from '../common/CustomVideoPlayer';

const VideoModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="video-modal-overlay" onClick={onClose}>
            <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>
                <CustomVideoPlayer
                    src="/assets/SOCOMONTAGE_ video.mp4"
                    isModal={true}
                    autoPlay={true}
                    onClose={onClose}
                />
            </div>
        </div>
    );
};

export default VideoModal;
