export type Embed = { type: 'iframe' | 'file'; src: string }

/** Turns a YouTube, Google Drive or direct video link into something playable on the page. */
export function toEmbed(link: string): Embed | null {
  let url: URL
  try {
    url = new URL(link, 'https://kai-barker.github.io')
  } catch {
    return null
  }
  const host = url.hostname.replace(/^(www|m)\./, '')

  if (host === 'youtu.be' || host === 'youtube.com') {
    const id =
      host === 'youtu.be'
        ? url.pathname.slice(1)
        : url.searchParams.get('v') ?? url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1]
    return id ? { type: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` } : null
  }
  if (host === 'drive.google.com') {
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] ?? url.searchParams.get('id')
    return id ? { type: 'iframe', src: `https://drive.google.com/file/d/${id}/preview` } : null
  }
  if (/\.(mp4|webm)$/i.test(url.pathname)) return { type: 'file', src: link }
  return null
}
