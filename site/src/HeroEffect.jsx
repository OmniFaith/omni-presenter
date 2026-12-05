import { lazy, Suspense, useSyncExternalStore } from 'react';

const LightRays = lazy(() => import('../effects/LightRays.jsx'));
const mediaQuery = '(min-width: 981px) and (prefers-reduced-motion: no-preference)';

function subscribe(listener) {
  const media = window.matchMedia(mediaQuery);
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}

function canAnimate() {
  return window.matchMedia(mediaQuery).matches;
}

function canAnimateOnServer() {
  return false;
}

export default function HeroEffect() {
  const showLightRays = useSyncExternalStore(subscribe, canAnimate, canAnimateOnServer);

  return (
    <div className="hero-effect" aria-hidden="true">
      {showLightRays && (
        <Suspense fallback={null}>
          <LightRays
            raysOrigin="top-right"
            raysColor="#6495fa"
            raysSpeed={0.35}
            lightSpread={1.45}
            rayLength={2.3}
            rayDensity={1.4}
            haze={0.34}
            intensity={1.1}
            fadeDistance={1.2}
            followMouse={false}
            cursorShadow={false}
            clickPulse={false}
            maxDevicePixelRatio={1}
          />
        </Suspense>
      )}
    </div>
  );
}
