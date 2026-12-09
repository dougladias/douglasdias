<template>
  <div class="mist pointer-events-none fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
    <span class="blob blob-warm" />
    <span class="blob blob-cool" />
    <span class="blob blob-cream" />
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
  opacity: 0.55;
  will-change: transform;
}

/* tons quentes, quase creme-acinzentados */
.blob-warm {
  top: -15%;
  left: -10%;
  background: radial-gradient(circle, rgba(214, 196, 170, 0.22), transparent 70%);
  animation: drift-a 38s ease-in-out infinite alternate;
}

/* névoa fria, cinza-azulada */
.blob-cool {
  bottom: -20%;
  right: -10%;
  background: radial-gradient(circle, rgba(140, 158, 186, 0.2), transparent 70%);
  animation: drift-b 46s ease-in-out infinite alternate;
}

/* creme bem suave no centro, puxa para a cor de destaque */
.blob-cream {
  top: 30%;
  left: 35%;
  width: 40vw;
  height: 40vw;
  background: radial-gradient(circle, rgba(242, 240, 234, 0.12), transparent 70%);
  animation: drift-c 52s ease-in-out infinite alternate;
}

@keyframes drift-a {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(12vw, 8vh, 0) scale(1.15); }
}

@keyframes drift-b {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-14vw, -10vh, 0) scale(1.1); }
}

@keyframes drift-c {
  from { transform: translate3d(0, 0, 0) scale(0.95); }
  to { transform: translate3d(-8vw, 12vh, 0) scale(1.1); }
}

@media (prefers-reduced-motion: reduce) {
  .blob {
    animation: none;
  }
}
</style>
