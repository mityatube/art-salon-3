<template>
  <v-container fluid class="section-media handcraft-section">
    <v-row
        justify="center"
        class="flex-column-on-mobile"
    >
      <v-col
          cols="12"
          md="6"
      >
        <div class="section-media__text">
          <h3 v-if="!mobile" class="handcraft-title">{{ sectionsData.handcraft.title }}</h3>
          <h4 v-else style="margin-bottom: 11px; font-size: 17px;" class="handcraft-title">{{ sectionsData.handcraft.title }}</h4>
          <p>
            {{ sectionsData.handcraft.text }}
          </p>
        </div>
      </v-col>
      <v-col
          cols="12"
          md="6"
      >
        <div class="section-media__image-wrapper">
          <v-img
              alt="Народные промыслы. Изображение не загрузилась"
              :src="app.baseURL + sectionsData.handcraft.image"
              cover
              class="section-media__image"
          />
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { sectionsData } from "~/data/sections";
import { useDisplay } from "vuetify";

const { app } = useRuntimeConfig()

const { mobile } = useDisplay();
</script>

<style scoped>
.handcraft-section {
  background: linear-gradient(to bottom, var(--color-white), var(--color-light-gray), var(--color-white));
}

.handcraft-title {
  margin-bottom: 11px;
}

.section-media :deep(.v-row) {
  --v-row-gap: 12px;
}

.section-media__image {
  width: 85%;
  aspect-ratio: 4 / 3;
  box-shadow: 0 7px 15px rgba(0, 0, 0, 0.08);
}

.section-media__text {
  margin-left: 10%;
  text-align: center;
  padding-left: 7%;
  max-width: 93%;
  padding-top: 11%;
}

@media (max-width: 1350px) {
  .section-media__text {
    padding-top: 3%;
  }
}

.section-media__text p {
  font-size: 25px;
  line-height: 1.7;
}

@media (max-width: 1170px) {
  .section-media__text {
    padding-top: 5%;
  }
  .section-media__text p {
    font-size: 20px;
  }
}

@media (max-width: 960px) {
  .section-media__text {
    margin-left: 0;
    padding-left: 0;
    max-width: 800px;
    margin: 0 auto;
    padding: 12px 0;
  }

  .section-media__text p {
    padding: 0;
  }

  .section-media__image {
    max-width: 100%;
  }

  .flex-column-on-mobile {
    align-items: center !important;
  }
}

@media (max-width: 840px) {
  .section-media {
    padding-bottom: 55px;
  }

  .section-media__text {
    max-width: 800px;
    margin: 0 auto;
  }

  .section-media__image {
    max-width: 100%;
    width: 100%;
    margin-left: 0;
  }

  .section-media__image-wrapper {
    display: flex;
    justify-content: center;
    padding: 0;
  }
}

@media (max-width: 765px) {
  .section-media__text p {
    font-size: 17px;
  }
}
</style>