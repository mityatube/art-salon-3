<template>
  <section id="about">
    <div class="section-about__banner">
      <img src="/images/derevnya_doma.jpg" alt="Деревня" class="section-about__banner-image"/>
    </div>
  </section>
  <section class="section-about">
    <About/>
  </section>
  <section id="arts" class="section-block section-block__content section--gray">
    <Arts/>
  </section>
  <section id="handcraft" class="section-block section-block__content">
    <Handcraft/>
  </section>
  <section id="contact" style="
  border-bottom: 1px solid rgb(223, 222, 222)">
    <ContactSection/>
  </section>
  <v-fab
      rounded="0"
      v-scroll="onScroll"
      :active="showScrollTop"
      location="bottom right"
      :color="COLORS.PRIMARY_LIGHT"
      icon="mdi-arrow-up"
      size="large"
      @click="scrollToTop"
      class="scroll-top-fab"
      style="position: fixed; bottom: 20px; right: 20px; z-index: 1000;"
  ></v-fab>
</template>

<script setup lang="ts">
import About from "~/components/sections/About.vue";
import Arts from "~/components/sections/Arts.vue";
import Handcraft from "~/components/sections/Handcraft.vue";
import ContactSection from "~/components/sections/ContactSection.vue";
import { COLORS, SCROLL_CONFIG } from '~/config/section';

const showScrollTop = ref(false);

const onScroll = () => {
  showScrollTop.value = window.scrollY > SCROLL_CONFIG.TOP_THRESHOLD;
};

const scrollToTop = () => {
  window.scrollTo({top: 0, behavior: 'smooth'});
};
</script>

<style scoped>
.section-about {
  border-bottom: 1px solid var(--color-border-gray);
}

.section-block {
  border-bottom: 1px solid var(--color-border-gray)
}

.section--gray {
  background: var(--color-light-gray);
}

.section-block__content {
  padding: 90px 0;
}

@media (max-width: 1170px) {
  .section-block__content {
    padding: 4px 0;
  }
}

@media (max-width: 618px) {
  .scroll-top-fab {
    transition: all 0.3s ease;
  }
}

.section-about__banner {
  width: 100%;
}

@media (min-width: 840px) {
  .section-about__banner {
    padding-top: 30px;
  }
}

.section-about__banner-image {
  width: 100%;
  height: auto;
  display: block;
  object-fit: cover;
  border-bottom: 1px solid var(--color-border-gray);
}

@media (max-width: 380px) {
  .section-about__banner-image {
    height: 135px;
  }
}

@media (max-width: 430px) {
  .section-about__banner-image {
    height: 143px;
  }
}

@media (max-width: 500px) {
  .section-about__banner-image {
    height: 147px;
  }
}

@media (max-width: 590px) {
  .section-about__banner-image {
    height: 155px;
  }
}
</style>