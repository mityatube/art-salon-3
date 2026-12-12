<template>
  <v-app-bar
      app
      elevation="0"
      color="white"
      height="75"
      class="px-4 border-b custom-header"
  >
    <div class="d-flex align-center header-top" style="width: 98%">
      <NuxtLink to="/" class="d-flex align-center text-decoration-none">
        <v-img
            src="/titileLogoVyatka.svg"
            class="logo mr-3"
            style="margin-bottom: 5px;"
            cover
        />
      </NuxtLink>
      <v-spacer/>
      <a target="_blank" class="d-none d-md-flex align-center mr-2">
        <v-btn
            v-for="social in contactInfo.socials"
            :key="social.name"
            width="40px"
            height="40px"
            :href="social.href"
            variant="plain"
            target="_blank"
            class="social-btn"
        >
          <v-tooltip activator="parent" location="top" :text="social.tooltip"></v-tooltip>
          <template #prepend>
            <v-icon v-if="!social.isSvg" size="31" :color="COLORS.BLACK" v-ripple>{{ social.icon }}</v-icon>
            <img
                v-else
                :src="useRuntimeConfig().app.baseURL + social.icon"
                width="31"
                height="31"
                class="invert-icon"
            >
          </template>
        </v-btn>
      </a>
      <v-app-bar-nav-icon
          class="d-md-none"
          @click="drawer = !drawer"
          :style="{ color: COLORS.PRIMARY }"
      />
    </div>
    <div class="d-none d-md-flex align-center nav-row justify-center w-100">
      <a
          v-for="item in menu"
          :key="item.title"
          :href="item.link"
          class="nav-link"
          @click="handleNavClick(item, $event)"
      >
        {{ item.title }}
      </a>
    </div>
  </v-app-bar>
  <v-navigation-drawer
      v-model="drawer"
      temporary
      width="100%"
      location="right"
      class="drawer-center"
  >
    <v-list>
      <v-list-item
          v-for="item in menu"
          :key="item.title"
          :href="item.link"
          :title="item.title"
          @click="handleNavClick(item, $event); drawer = false"
      />
    </v-list>
    <div class="d-flex justify-center align-center pa-4" style="margin-top: 30px;">
      <v-btn
          v-for="social in contactInfo.socials"
          :key="'drawer-' + social.name"
          width="48px"
          height="48px"
          :href="social.href"
          variant="plain"
          target="_blank"
          class="social-btn mx-1"
      >
        <v-tooltip activator="parent" location="top" :text="social.tooltip"></v-tooltip>
        <template #prepend>
          <v-icon v-if="!social.isSvg" size="31" :color="COLORS.BLACK" v-ripple>{{ social.icon }}</v-icon>
          <img
              v-else
              :src="useRuntimeConfig().app.baseURL + social.icon"
              width="31"
              height="31"
              class="invert-icon"
          >
        </template>
      </v-btn>
    </div>
  </v-navigation-drawer>
</template>

<script setup lang="ts">
import {ref} from 'vue'
import {navigationItems} from "~/config/navigation"
import {COLORS} from '~/config/section'
import {contactInfo} from '~/config/contacts.ts'
import {useNavScroll} from '~/config/useNavScroll'

const drawer = ref(false)
const menu = navigationItems
const { handleNavClick } = useNavScroll()
</script>

<style scoped>
.logo {
  margin-left: 5%;
  margin-top: 5%;
  width: 180px;
  height: 57px;
  flex: none;
}


.border-b {
  border-bottom: 1px solid var(--color-border-gray);
  box-shadow: 0 7px 15px rgba(0, 0, 0, 0.08);
}

.nav-link {
  position: relative;
  text-decoration: none;
  color: var(--color-black);
  font-weight: 500;
  font-size: 12pt;
  opacity: 1;
}

.nav-link:hover {
  opacity: 0.7;
  transition: opacity 0.2s ease;
}

.drawer-center {
  background: linear-gradient(180deg, var(--color-light-gray) 25%, var(--color-white) 100%);
}

.drawer-center :deep(.v-list-item) {
  text-align: center;
  justify-content: center;
  background: transparent !important;
  position: relative;
  opacity: 1;
  transition: opacity 0.2s ease;
}

.drawer-center :deep(.v-list-item:hover) {
  opacity: 0.7;
  background: transparent !important;
}

.drawer-center :deep(.v-list-item::after) {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width 0.25s ease, left 0.25s ease;
}

.drawer-center :deep(.v-list-item:hover::after) {
  width: 100%;
  left: 0;
}

.drawer-center :deep(.v-list-item-title) {
  font-weight: 400;
  font-size: 19px;
  padding: 22px 0;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -0.5px;
  width: 0;
  height: 2.5px;
  background: var(--color-primary);
  transition: width 0.25s ease;
}

.nav-link:hover::after {
  width: 100%;
}

@media (min-width: 840px) {
  .custom-header {
    height: 105px !important;
  }
  .custom-header :deep(.v-toolbar__content) {
    flex-direction: column !important;
    height: auto !important;
  }
  .header-top {
    border-bottom: 1px solid var(--color-border-black);
  }
  .nav-row {
    gap: 150px;
  }
}

@media (min-width: 840px) and (max-width: 959px) {
  .nav-row {
    gap: 100px;
  }
}

.social-btn {
  opacity: 1 !important;
  transition: opacity 0.2s ease;
}

.social-btn:hover {
  opacity: 0.7 !important;
}
</style>