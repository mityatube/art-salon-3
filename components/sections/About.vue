<template>
  <div class="d-flex justify-center section-align">
    <v-container fluid class="section__container">
      <v-row justify="center">
        <v-col cols="12" class="text-center">
          <div>
            <h3 v-if="!mobile">{{ sectionsData.about.title }}</h3>
            <h4 v-else>{{ sectionsData.about.title }}</h4>
            <h4 v-if="!mobile">{{ sectionsData.about.subtitle }}</h4>
            <h5 v-else>{{ sectionsData.about.subtitle }}</h5>
            <p class="section__container__text">
              {{ sectionsData.about.text }}
            </p>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>

</template>

<script setup lang="ts">
import {sectionsData} from "~/data/sections";
import {useDisplay} from "vuetify";

const {mobile} = useDisplay();
</script>

<style scoped>
.section__container {
  min-height: 20vh;
  display: flex;
  align-items: center;
}

.section-align {
  background: linear-gradient(180deg, #f4f4f4 5%, #FFFFFF 100%);
  padding-top: 30px;
  padding-bottom: 50px;
}

.section__container__text {
  font-size: 25px;
  line-height: 1.7;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

@media (max-width: 1145px) {
  .section__container p {
    font-size: 20px;
  }
}

@media (max-width: 840px) {
  .section-align {
    padding-top: 10px;
    padding-bottom: 30px;
  }
}

@media (max-width: 765px) {
  .section__container p {
    font-size: 17px;
  }
}
</style>