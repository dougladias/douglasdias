<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'

// Fumaça: névoas que derivam sozinhas, reagem ao mouse ou ao dedo (parallax)
// e soltam uma "baforada" onde você toca ou clica.
const root = ref<HTMLElement | null>(null)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
// celular: versão leve, sem desfoque nem animação do ruído (pesam muito em aparelhos fracos)
const isLight = window.matchMedia('(max-width: 767px)').matches

// profundidade de cada camada: quanto maior, mais ela se move com o ponteiro
const DEPTHS = [0.6, 1, 0.4, 0.8, 0.5]

let cleanup: (() => void) | undefined

onMounted(() => {
  if (isLight && root.value) {
    root.value.classList.add('is-light')
    root.value.querySelectorAll('animate').forEach((a) => a.remove())
  }
  if (reduceMotion || !root.value) return

  const blobs = Array.from(root.value.querySelectorAll<HTMLElement>('.blob, .smoke-layer'))
  const movers = blobs.map((el, i) => {
    const depth = DEPTHS[i] ?? 0.7
    return {
      depth,
      x: gsap.quickTo(el, 'x', { duration: 1.6, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1.6, ease: 'power3.out' }),
    }
  })

  const onMove = (e: PointerEvent) => {
    // a névoa se abre no ponto do ponteiro (funciona com mouse e com o dedo)
    root.value?.style.setProperty('--mx', `${e.clientX}px`)
    root.value?.style.setProperty('--my', `${e.clientY}px`)

    const nx = e.clientX / window.innerWidth - 0.5
    const ny = e.clientY / window.innerHeight - 0.5
    movers.forEach((m) => {
      m.x(nx * m.depth * -120)
      m.y(ny * m.depth * -80)
    })
  }

  const onDown = (e: PointerEvent) => {
    const puff = document.createElement('span')
    puff.style.cssText = [
      'position:absolute',
      `left:${e.clientX}px`,
      `top:${e.clientY}px`,
      'width:28vw',
      'height:28vw',
      'min-width:260px',
      'min-height:260px',
      'border-radius:9999px',
      'pointer-events:none',
      ...(isLight ? [] : ['filter:blur(50px)']),
      'background:radial-gradient(circle, rgba(242,240,234,0.35), transparent 70%)',
      'transform:translate(-50%,-50%) scale(0.2)',
      'opacity:0.7',
    ].join(';')
    root.value?.appendChild(puff)
    gsap.to(puff, {
      scale: 3,
      opacity: 0,
      duration: 2.6,
      ease: 'power2.out',
      onComplete: () => puff.remove(),
    })
  }

  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown, { passive: true })

  cleanup = () => {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerdown', onDown)
  }
})

onUnmounted(() => cleanup?.())
</script>

<template>
  <div ref="root" class="mist pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
    <span class="blob blob-warm" />
    <span class="blob blob-cool" />
    <span class="blob blob-cream" />
    <span class="blob blob-ash" />

    <!-- textura de fumaça: ruído fractal animado, em tons de creme -->
    <svg class="smoke-layer" aria-hidden="true" focusable="false">
      <defs>
        <!-- nuvens escuras, em movimento lento -->
        <filter id="fog-cloud" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="5" seed="4">
            <animate attributeName="baseFrequency" dur="45s" values="0.006 0.009;0.0085 0.0065;0.006 0.009" repeatCount="indefinite" />
          </feTurbulence>
          <feColorMatrix type="matrix" values="0 0 0 0 0.04  0 0 0 0 0.04  0 0 0 0 0.05  0 0 0 1.8 -0.8" />
        </filter>
        <!-- grão fino por cima das nuvens -->
        <filter id="fog-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="9" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.22  0 0 0 0 0.23  0 0 0 0 0.26  0 0 0 1.6 -0.6" />
        </filter>
      </defs>
      <rect width="100%" height="100%" filter="url(#fog-cloud)" />
      <rect width="100%" height="100%" filter="url(#fog-grain)" opacity="0.7" />
    </svg>
  </div>
</template>

<style scoped>
.blob {
  position: absolute;
  width: 55vw;
  height: 55vw;
  min-width: 420px;
  min-height: 420px;
  border-radius: 9999px;
  filter: blur(110px);
  opacity: 0.35;
  will-change: transform;
}

/* tons quentes, quase creme-acinzentados */
.blob-warm {
  top: -15%;
  left: -10%;
  background: radial-gradient(circle, rgba(214, 196, 170, 0.38), transparent 70%);
  animation: drift-a 60s linear infinite;
}

/* névoa fria, cinza-azulada */
.blob-cool {
  bottom: -20%;
  right: -10%;
  background: radial-gradient(circle, rgba(140, 158, 186, 0.34), transparent 70%);
  animation: drift-b 70s linear infinite;
}

/* creme bem suave no centro, puxa para a cor de destaque */
.blob-cream {
  top: 30%;
  left: 35%;
  width: 40vw;
  height: 40vw;
  background: radial-gradient(circle, rgba(242, 240, 234, 0.2), transparent 70%);
  animation: drift-c 80s linear infinite;
}

/* textura de fumaça por cima das névoas, suave e em movimento */
.smoke-layer {
  position: absolute;
  left: -20%;
  top: -5%;
  width: 140%;
  height: 110%;
  opacity: 0.45;
  filter: blur(3px);
  /* a névoa se abre em volta do ponteiro (--mx / --my) e se fecha de novo ao se afastar */
  -webkit-mask-image: radial-gradient(circle 260px at var(--mx, 50%) var(--my, 50%), transparent 0%, #000 100%);
  animation: fog-flow 80s linear infinite;
  mask-image: radial-gradient(circle 260px at var(--mx, 50%) var(--my, 50%), transparent 0%, #000 100%);
}

/* cinza escuro denso, dá volume à fumaça */
.blob-ash {
  top: 45%;
  left: -15%;
  width: 45vw;
  height: 45vw;
  background: radial-gradient(circle, rgba(90, 96, 110, 0.4), transparent 70%);
  animation: drift-d 90s linear infinite;
}

@keyframes drift-a {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-14vw, 0, 0) scale(1.15); }
}

@keyframes drift-b {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-14vw, 0, 0) scale(1.1); }
}

@keyframes drift-c {
  from { transform: translate3d(0, 0, 0) scale(0.95); }
  to { transform: translate3d(-14vw, 0, 0) scale(1.1); }
}

@keyframes drift-d {
  from { transform: translate3d(0, 0, 0) scale(1.05); }
  to { transform: translate3d(-14vw, 0, 0) scale(0.95); }
}

/* a camada da névoa contém o que está dentro dela: nada vaza e aumenta a largura da página (principalmente no celular) */
.mist {
  contain: paint;
}

/* celular: sem desfoque e sem animação do ruído */
.is-light .blob,
.is-light .smoke-layer {
  filter: none;
}

@keyframes fog-flow {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-10%, 0, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .blob {
    animation: none;
  }
}
</style>
