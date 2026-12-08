import { useRef, useState } from 'react';
import { GerakIcon, type GerakHandle } from 'gerak/react';

export function ProductPreview() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const heart = useRef<GerakHandle>(null);
  const bookmark = useRef<GerakHandle>(null);
  const card = useRef<HTMLDivElement>(null);
  const reaction = useRef<Animation | null>(null);

  function respond() {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    reaction.current?.cancel();
    reaction.current =
      card.current?.animate(
        [
          { transform: 'translateY(0) scale(1)' },
          { transform: 'translateY(1px) scale(0.995)', offset: 0.25 },
          { transform: 'translateY(-1px) scale(1.002)', offset: 0.65 },
          { transform: 'translateY(0) scale(1)' },
        ],
        { duration: 320, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      ) ?? null;
  }

  return (
    <section className="product-preview" aria-labelledby="product-preview-title">
      <div className="product-preview-intro">
        <h2 id="product-preview-title">See them in action.</h2>
      </div>
      <div className="product-preview-stage">
        <div ref={card} className="product-preview-card" aria-label="Interactive example">
          <div className="product-preview-person">
            <span className="product-preview-avatar" aria-hidden="true">
              D
            </span>
            <div>
              <strong>Dendi Anugerah</strong>
              <span>Just now</span>
            </div>
            <span className="product-preview-tag">Update</span>
          </div>
          <p className="product-preview-message">Just finished a new project. What do you think?</p>
          <div className="product-preview-actions">
            <div className="product-preview-action-group">
              <svg
                className="product-preview-scribble"
                viewBox="0 0 220 60"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  pathLength="1"
                  d="M112 5C62 2 14 5 9 23 1 46 37 54 102 55c55 1 105-2 109-20 5-18-13-29-54-30-19-1-33-1-45 0"
                />
              </svg>
              <button
                type="button"
                aria-pressed={liked}
                onClick={() => {
                  const next = !liked;
                  setLiked(next);
                  respond();
                  heart.current?.play({ state: next ? 'liked' : 'unliked', gesture: true });
                }}
              >
                <GerakIcon
                  ref={heart}
                  name="heart"
                  size={19}
                  state={liked ? 'liked' : 'unliked'}
                  trigger="manual"
                />
                <span key={liked ? 'liked' : 'like'} className="product-preview-action-label">
                  {liked ? 'Liked' : 'Like'}
                </span>
                <span className="product-preview-count" aria-label={`${liked ? 13 : 12} likes`}>
                  {liked ? 13 : 12}
                </span>
              </button>
              <button
                type="button"
                aria-pressed={saved}
                onClick={() => {
                  const next = !saved;
                  setSaved(next);
                  respond();
                  bookmark.current?.play({ state: next ? 'saved' : 'unsaved', gesture: true });
                }}
              >
                <GerakIcon
                  ref={bookmark}
                  name="bookmark"
                  size={19}
                  state={saved ? 'saved' : 'unsaved'}
                  trigger="manual"
                />
                <span key={saved ? 'saved' : 'save'} className="product-preview-action-label">
                  {saved ? 'Saved' : 'Save'}
                </span>
              </button>
            </div>
          </div>
          <span
            className="product-preview-prompt"
            aria-hidden="true"
          >
            <svg viewBox="0 0 28 16" fill="none" aria-hidden="true">
              <path
                d="M2 1c4 8 11 12 24 13"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            try these
          </span>
        </div>
      </div>
    </section>
  );
}
