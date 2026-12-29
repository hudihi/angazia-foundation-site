import { text } from '../content.js';

// A free-licence photo with the credit its CC BY-SA licence requires.
export default function Photo({ t, src, photo, className = '' }) {
  return (
    <figure className={`photo ${className}`}>
      <img src={src} alt={t(photo.alt)} width={photo.width} height={photo.height} loading="lazy" />
      <figcaption>
        {t(text.photoBy)} <a href={photo.source} target="_blank" rel="noopener">{photo.author}</a>,{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener license">CC BY-SA 4.0</a> ({t(text.cropped)})
      </figcaption>
    </figure>
  );
}
