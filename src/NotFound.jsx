import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './NotFound.css';

// Scene geometry (SVG user units). Slot i sits at x = 66 + 100 * i; the fork happens at slot 404.
const W = 72;
const H = 56;
const MAIN_Y = 206;
const ORPHAN_Y = 92;
const cx = (i) => 66 + i * 100;
const hashes = ['0x9c…e1', '0x41…7b', '0xd2…08', '0x6f…c4', '0xa7…3d', '0x1b…f9', '0xe0…52', '0x58…aa', '0x3c…16'];

// Canonical chain: slots 400–408. `d` is when the block appears, in seconds.
const chain = [0.2, 0.55, 0.9, 1.25, 1.9, 3.9, 4.3, 4.7, 5.1].map((d, i) => ({ i, d }));
const ORPHAN_AT = 1.9;
const DETACH_AT = 4.5;

// Validators along the bottom; each fires one attestation. Three of twelve vote for the orphan.
const validators = Array.from({ length: 12 }, (_, k) => {
  const toOrphan = k === 1 || k === 6 || k === 10;
  return {
    x: 124 + k * 48,
    d: 2.3 + ((k * 7) % 12) * 0.1,
    toOrphan,
    tx: cx(4) + ((k % 5) - 2) * 9,
    ty: toOrphan ? ORPHAN_Y + H / 2 - 4 : MAIN_Y + H / 2 - 6,
  };
});
const VALIDATOR_Y = 318;

/*
  Chrome does not render keyframed SVG transforms that read CSS variables, so each vote's flight is
  written out as literal keyframes: a quadratic Bézier from validator to block, sampled with easing.
  Votes for the orphan swing wide around the canonical block.
*/
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const flight = (v, k) => {
  const [x0, y0, x2, y2] = [v.x, VALIDATOR_Y, v.tx, v.ty];
  const side = v.x < x2 ? -1 : 1;
  const [x1, y1] = v.toOrphan ? [x2 + side * 150, (y0 + y2) / 2 + 20] : [(x0 + x2) / 2, y2 + 4];
  const steps = Array.from({ length: 13 }, (_, n) => {
    const t = ease(n / 12);
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * x1 + t ** 2 * x2;
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * y1 + t ** 2 * y2;
    const opacity = n === 0 || n === 12 ? 0 : 1;
    return `${((n / 12) * 100).toFixed(1)}%{transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px);opacity:${opacity}}`;
  });
  return `@keyframes nf-vote-${k}{${steps.join('')}}`;
};
// The head tag hops to each new canonical block as it lands (3.9s, 4.3s, 4.7s, 5.1s).
const headKeyframes = `@keyframes nf-head{0%{opacity:0;transform:translateX(${cx(4)}px)}12%{opacity:1;transform:translateX(${cx(4)}px)}22%{transform:translateX(${cx(5)}px)}50%{transform:translateX(${cx(6)}px)}78%{transform:translateX(${cx(7)}px)}100%{opacity:1;transform:translateX(${cx(8)}px)}}`;
const sceneKeyframes = validators.map(flight).join('') + headKeyframes;

const short = (path) => (path.length > 11 ? `${path.slice(0, 10)}…` : path);
const sec = (value) => `${value}s`;

function Block({ i, d, head }) {
  return (
    <g transform={`translate(${cx(i) - W / 2} ${MAIN_Y - H / 2})`}>
      <g className="nf-pop" style={{ '--d': sec(d) }}>
        <rect className={head ? 'nf-block nf-block-head' : 'nf-block'} width={W} height={H} rx="9" />
        <text className="nf-slot" x={W / 2} y="23">#{400 + i}</text>
        <text className="nf-hash" x={W / 2} y="40">{hashes[i]}</text>
      </g>
    </g>
  );
}

function ChainLink({ from, to, d }) {
  const x1 = cx(from) + W / 2;
  const x2 = cx(to) - W / 2;
  return <path className="nf-link" pathLength="1" d={`M${x1} ${MAIN_Y}H${x2}`} style={{ '--d': sec(d) }} />;
}

function Scene({ path }) {
  const forkFrom = cx(3) + W / 2;
  const forkTo = cx(4) - W / 2;
  return (
    <svg className="nf-scene" viewBox="0 0 720 350" role="img" aria-label={`Animation: the block for ${path} loses the fork choice and is orphaned.`}>
      <defs>
        <linearGradient id="nf-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".06" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id="nf-mask"><rect width="720" height="350" fill="url(#nf-fade)" /></mask>
      </defs>
      <style>{sceneKeyframes}</style>

      <g mask="url(#nf-mask)">
        <g className="nf-pan">
          <path className="nf-history" d={`M-120 ${MAIN_Y}H${cx(0) - W / 2}`} />
          {chain.slice(1).map(({ i, d }) => (
            <ChainLink key={i} from={i - 1} to={i} d={d - 0.15} />
          ))}
          <path
            className="nf-link nf-link-orphan"
            pathLength="1"
            d={`M${forkFrom} ${MAIN_Y}C${forkFrom + 40} ${MAIN_Y} ${forkTo - 40} ${ORPHAN_Y} ${forkTo} ${ORPHAN_Y}`}
            style={{ '--d': sec(ORPHAN_AT - 0.15), '--detach': sec(DETACH_AT) }}
          />
          {chain.map(({ i, d }) => <Block key={i} i={i} d={d} head={i === 8} />)}

          <text className="nf-tally" x={cx(4)} y={MAIN_Y + H / 2 + 22} style={{ '--d': '3.5s' }}>9 votes</text>

          <g className="nf-head" style={{ transform: `translateX(${cx(8)}px)` }}>
            <rect x="-22" y={MAIN_Y - H / 2 - 30} width="44" height="18" rx="9" />
            <text x="0" y={MAIN_Y - H / 2 - 17}>head</text>
          </g>

          {/* The visitor's page: proposed at slot 404, then orphaned. */}
          <g transform={`translate(${cx(4) - W / 2} ${ORPHAN_Y - H / 2})`}>
            <g className="nf-drift" style={{ '--detach': sec(DETACH_AT) }}>
              <g className="nf-bob" style={{ '--bob': sec(DETACH_AT + 1.4) }}>
                <g className="nf-pop" style={{ '--d': sec(ORPHAN_AT) }}>
                  <rect className="nf-block nf-orphan-live" width={W} height={H} rx="9" style={{ '--detach': sec(DETACH_AT) }} />
                  <rect className="nf-block nf-orphan-dead" width={W} height={H} rx="9" style={{ '--detach': sec(DETACH_AT) }} />
                  <text className="nf-slot" x={W / 2} y="23">#404</text>
                  <text className="nf-hash nf-url" x={W / 2} y="40">{short(path)}</text>
                  <text className="nf-tally nf-tally-orphan" x={W / 2} y="-9" style={{ '--d': '3.5s' }}>3 votes</text>
                  <text className="nf-orphaned" x={W + 12} y={H / 2 + 4} style={{ '--d': sec(DETACH_AT + 0.6) }}>orphaned</text>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      <text className="nf-label" x="24" y={VALIDATOR_Y + 4}>validators</text>
      {validators.map((v) => (
        <circle key={v.x} className="nf-validator" cx={v.x} cy={VALIDATOR_Y} r="5" style={{ '--d': sec(v.d) }} />
      ))}
      {validators.map((v, k) => (
        <circle
          key={v.x}
          className={v.toOrphan ? 'nf-vote nf-vote-orphan' : 'nf-vote'}
          r="4"
          style={{ animation: `nf-vote-${k} .95s ${sec(v.d)} linear both` }}
        />
      ))}
    </svg>
  );
}

export default function NotFound() {
  const { pathname } = useLocation();
  const [run, setRun] = useState(0);

  return (
    <section className="nf" aria-labelledby="nf-heading" key={run}>
      <p className="nf-eyebrow">Error 404 · slot 404</p>
      <h2 id="nf-heading">This page lost the fork choice.</h2>
      <Scene path={pathname} />
      <div className="nf-copy">
        <p>
          A block for <code>{pathname}</code> was proposed, but validators attested to another head.
          It is now orphaned and will never be finalized.
        </p>
        <p className="nf-actions">
          <Link className="nf-reorg" to="/">Reorg to canonical chain <span aria-hidden="true">→</span></Link>
          <button type="button" className="nf-replay" onClick={() => setRun((n) => n + 1)}>Replay</button>
        </p>
      </div>
    </section>
  );
}
