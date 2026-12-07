import { createContext, useContext, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { toEmbed } from '../lib/video'

interface Video { url: string; title: string }
const VideoContext = createContext<(video: Video) => void>(() => {})

/** Opens the video in a player on the page. Links it can't embed open in a new tab. */
export function VideoLink({ url, title, children }: Video & { children: ReactNode }) {
  const play = useContext(VideoContext)
  const onClick = (e: MouseEvent) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !toEmbed(url)) return
    e.preventDefault()
    play({ url, title })
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" onClick={onClick}>
      <span className="play" aria-hidden="true" />{children}
    </a>
  )
}

export function VideoProvider({ children }: { children: ReactNode }) {
  const [video, setVideo] = useState<Video | null>(null)
  return (
    <VideoContext value={setVideo}>
      {children}
      {video && <Player video={video} onClose={() => setVideo(null)} />}
    </VideoContext>
  )
}

function Player({ video, onClose }: { video: Video; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const embed = toEmbed(video.url)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    ref.current?.showModal()
    return () => opener?.focus({ preventScroll: true })
  }, [])

  return (
    <dialog ref={ref} className="player" aria-label={video.title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="player-bar">
        <b>{video.title}</b>
        <a href={video.url} target="_blank" rel="noreferrer">Open in a new tab</a>
        <button type="button" onClick={() => ref.current?.close()}>Close</button>
      </div>
      {embed?.type === 'file' ? (
        <video src={embed.src} controls autoPlay />
      ) : (
        <iframe src={embed?.src} title={video.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen />
      )}
    </dialog>
  )
}
