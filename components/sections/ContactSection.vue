<template>
  <div class="contact-anchor"></div>
  <v-container fluid class="map-container map-info-container section-container">
    <v-row justify="center">
      <v-col cols="12" class="text-center">
        <div class="main-page-content">
          <div class="contact-wrapper">
            <v-col
                cols="12"
                md="6"
            >
              <div class="map-block">
                <iframe style="border: none;" width="95%" height="320px"
                        src="https://platform.2gis.ru/api/map-constructor/widget?id=bd5a8fb1-4361-4bc7-ab8f-c1300d32068e"
                        sandbox="allow-same-origin allow-scripts allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"></iframe>
              </div>
            </v-col>
            <v-col
                cols="12"
                md="6"
            >
              <div class="contact-info">
                <div>
                  <h5 class="text-white mb-5">РЕЖИМ РАБОТЫ</h5>
                  <div
                      v-for="item in contactInfo.schedule"
                      :key="item.days"
                      class="schedule-item"
                  >
                    <span>{{ item.days }}</span>
                    <span>{{ item.hours }}</span>
                  </div>
                </div>
                <div>
                  <h5 class="text-white mb-5">СВЯЖИТЕСЬ С НАМИ</h5>
                  <div class="schedule-bottom-item">
                    <span>Телефон</span>
                    <a :href="contactInfo.phoneHref" class="contact-link">{{ contactInfo.phone }}</a>
                  </div>
                  <div class="schedule-bottom-item email-margin">
                    <span>Email</span>
                    <a :href="contactInfo.emailHref" class="contact-link">{{ contactInfo.email }}</a>
                  </div>
                </div>
              </div>
            </v-col>
          </div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import {contactInfo} from '~/config/contacts'
</script>

<style scoped>
.main-page-content {
  width: 100%;
}

.map-info-container {
  max-width: 100%;
}

.map-container {
  min-height: auto;
  background-color: #E8AC66;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 11px 0;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

.contact-wrapper {
  display: flex;
  gap: 50px;
  width: 100%;
  align-items: stretch;
}

.map-block {
  min-width: 0;
  margin-left: 20%;
}

.contact-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
  width: 80%;
}

.contact-info h5 {
  font-weight: 450;
  letter-spacing: 1px;
}


.contact-link {
  color: white;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.contact-link:hover {
  opacity: 0.7;
}

.schedule-item {
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 450;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.schedule-bottom-item {
  display: flex;
  justify-content: space-between;
  font-size: 18px;
  font-weight: 450;
  padding-bottom: 8px;
}

@media (max-width: 1170px) {
  .map-container {
    padding: 10px 20px;
  }

  .contact-wrapper {
    flex-direction: column;
    gap: 5px;
  }

  .map-block {
    margin-left: 3%;
    width: 99%;
  }

  .contact-info {
    width: 100%;
  }
}

@media (max-width: 782px) {
  .contact-wrapper {
    flex-direction: column;
  }

  .map-block {
    margin-left: 0%;
    width: 100%;
  }

  .map-container {
    min-height: 50vh;
    padding: 10px 10px;
  }

  .map-frame {
    width: 99%;
  }

  h5 {
    font-size: 14px;
  }

  .schedule-item,
  .schedule-bottom-item {
    font-size: 14px;
  }
}
</style>