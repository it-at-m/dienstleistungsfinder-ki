<template>
  <m-intro>
    <div class="m-intro__inner dlf-intro__inner">
      <h1 class="m-intro__title">KI-Suche</h1>
      <p class="m-intro__lead">
        Stellen Sie Ihre Frage zu städtischen Leistungen &amp; Angeboten an
        unsere Künstliche Intelligenz! Bitte geben Sie dabei keine
        personenbezogenen Daten gemäß Datenschutzgrundverordnung (DSGVO) an.
      </p>
      <slot></slot>
    </div>
  </m-intro>
</template>

<style scoped>
.dlf-intro__inner {
  max-width: 50rem;
}
</style>
