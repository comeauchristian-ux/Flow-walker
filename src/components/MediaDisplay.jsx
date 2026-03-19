import { useEffect, useState } from 'react';

function SequenceMedia({ media, alt }) {
  const frames = media.frames ?? [];
  const interval = media.interval ?? 1500;
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    setFrameIndex(0);
  }, [frames]);

  useEffect(() => {
    if (frames.length <= 1) {
      return undefined;
    }

    const timerId = window.setInterval(() => {
      setFrameIndex((current) => (current + 1) % frames.length);
    }, interval);

    return () => {
      window.clearInterval(timerId);
    };
  }, [frames, interval]);

  if (!frames.length) {
    return null;
  }

  return (
    <>
      <img className="media-frame" src={frames[frameIndex]} alt={alt} />
      <span className="media-sequence-badge">
        Frame {frameIndex + 1}/{frames.length}
      </span>
    </>
  );
}

function Placeholder({ name }) {
  return (
    <div className="media-placeholder">
      <span className="media-placeholder-label">No media attached</span>
      <div className="media-placeholder-name">{name}</div>
    </div>
  );
}

export function MediaDisplay({ block, status = 'ready' }) {
  const media = block.media;
  const className = `media-display media-display--${status}`;
  const label = block.side ? `${block.name} - ${block.side}` : block.name;

  if (!media) {
    return (
      <section className={className} aria-label={`${label} placeholder`}>
        <Placeholder name={label} />
      </section>
    );
  }

  if (media.type === 'image' && media.src) {
    return (
      <section className={className} aria-label={`${label} media`}>
        <img src={media.src} alt={label} />
      </section>
    );
  }

  if (media.type === 'sequence') {
    return (
      <section className={className} aria-label={`${label} media sequence`}>
        <SequenceMedia media={media} alt={label} />
      </section>
    );
  }

  return (
    <section className={className} aria-label={`${label} placeholder`}>
      <Placeholder name={label} />
    </section>
  );
}
