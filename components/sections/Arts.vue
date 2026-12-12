<template>
  <v-container fluid class="section-media">
    <v-row
        justify="center"
        class="flex-column-on-mobile"
    >
      <v-col
          cols="12"
          md="6"
      >
        <div class="section-media__image-wrapper">
          <v-defaults-provider
              :defaults="{ VBtn: { variant: 'outlined', color: '#eee' } }"
          >
            <v-carousel
                class="section-media__carousel"
                :show-arrows="true"
                hide-delimiters
                :progress="COLORS.PRIMARY"
            >
              <v-carousel-item
                  v-for="(item, i) in sectionsData.paintings"
                  :key="i"
                  :src="app.baseURL + item.image"
                  alt="Картины. Изображения не загрузились"
              ></v-carousel-item>
            </v-carousel>
          </v-defaults-provider>
        </div>
      </v-col>
      <v-col
          cols="12"
          md="6"
      >
        <div class="section-media__text">
          <h3 v-if="!mobile" style="margin-bottom: 11px;">{{ sectionsData.arts.title }}</h3>
          <h4 v-else style="margin-bottom: 11px; font-size: 17px;">{{ sectionsData.arts.title }}</h4>
          <p>
            {{ sectionsData.arts.text }}
          </p>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {sectionsData} from "~/data/sections";
import {useDisplay} from "vuetify";
import {COLORS} from '~/config/section';

const {app} = useRuntimeConfig()

const {mobile} = useDisplay();
</script>

<style scoped>
.section-media {
  max-width: 80%;
  margin-left: 11%;
}

.section-media :deep(.v-row) {
  --v-row-gap: 12px;
}

.section-media__image-wrapper {
  display: flex;
  justify-content: center;
}

.section-media__carousel {
  width: 100%;
  box-shadow: 0 7px 15px rgba(0, 0, 0, 0.08);
}

.section-media__carousel :deep(.v-carousel__prev),
.section-media__carousel :deep(.v-carousel__next) {
  background-color: transparent !important;
}

.section-media__carousel :deep(.v-carousel__prev .v-btn),
.section-media__carousel :deep(.v-carousel__next .v-btn) {
  background-color: transparent !important;
  box-shadow: none !important;
}

.section-media__text {
  font-size: 25px;
  line-height: 1.7;
  text-align: center;
  padding-top: 11%;
}

@media (max-width: 1145px) {
  .section-media__text {
    padding-top: 18%;
  }

  .section-media {
    max-width: 80%;
    margin-left: 10%;
  }

  .section-media__text p {
    font-size: 20px;
  }
}

@media (max-width: 960px) {
  .section-media {
    max-width: 100%;
    margin-left: 0;
  }

  .section-media__text {
    padding: 12px 0;
    max-width: 800px;
    margin: 0 auto;
  }

  .section-media__carousel {
    height: 350px !important;
    max-width: 100%;
  }

  .flex-column-on-mobile {
    align-items: center !important;
  }
}

@media (max-width: 840px) {
  .section-media {
    padding-top: 50px;
  }

  .section-media__carousel {
    max-width: 100%;
  }
}

@media (max-width: 765px) {
  .section-media__text p {
    font-size: 17px;
  }
}
</style>