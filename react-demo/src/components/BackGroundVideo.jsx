    import React from 'react';
    import videoSource from '../assets/gostilje.mp4'; // If in src/assets

    const VideoBackground = () => {
      return (
        <div className="video-background-container">
          <video autoPlay loop muted className="background-video">
            <source src={videoSource} type="video/mp4" />
            Your browser does not support the video tag.
          
</video>
          {/* Content to overlay on the video */}
          <div className="content-overlay">
            <h1>Your Content Here</h1>
            <p>This text will appear on top of the video.</p>
          </div>
        </div>
      );
    };

    export default VideoBackground;