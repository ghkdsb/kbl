import { useParams } from 'react-router-dom';

const videoFiles = {
  video1: {
    src: '/videos/video1.mp4',
    title: '[한국가스공사 vs KT] 4/18 6강 플레이오프 4차전 I 2024-25 KCC 프로농구 I 하이라이트'
  },
  video2: {
    src: '/videos/video2.mp4',
    title: '[정관장 vs 현대모비스] 4/17 6강 플레이오프 3차전 I 2024-25 KCC 프로농구 I 하이라이트'
  },
  video3: {
    src: '/videos/video3.mp4',
    title: '[한국가스공사 vs KT] 4/16 6강 플레이오프 3차전 I 2024-25 KCC 프로농구 I 하이라이트'
  }
};

const VideoPlayer = () => {
  const { id } = useParams();
  const video = videoFiles[id];

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <video width="1280" height="720" controls autoPlay muted loop>
        <source src={video.src} type="video/mp4" />
      </video>
      <h2>{video.title}</h2>
    </div>
  );
};

export default VideoPlayer;