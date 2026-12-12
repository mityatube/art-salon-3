<template>
  <footer class="art-footer">
    <v-container fluid>
      <v-row justify="center" class="social-row">
        <v-col cols="12" class="text-center">
          <div class="social-buttons">
            <v-btn
                v-for="social in contactInfo.socials"
                :key="social.name"
                width="55px"
                height="55px"
                :href="social.href"
                variant="plain"
                target="_blank"
                class="social-btn"
            >
              <v-tooltip activator="parent" location="top" :text="social.tooltip"></v-tooltip>
              <template #prepend>
                <v-icon v-if="!social.isSvg" size="45" class="invert-icon" v-ripple>{{ social.icon }}</v-icon>
                <img
                    v-else
                    :src="useRuntimeConfig().app.baseURL + social.icon"
                    width="45"
                    height="45"
                    class="invert-icon"
                >
              </template>
            </v-btn>
          </div>
        </v-col>
      </v-row>

      <v-row justify="center" align="center">
        <v-col cols="12" md="5">
          <div class="logo-image-footer">
            <v-img
                :src="useRuntimeConfig().app.baseURL + 'logoVyatkaArt.svg'"
                class="logo-image"
                cover
            />
          </div>
        </v-col>
        <v-col cols="12" md="2" class="text-center footer-block">
          <ul>
            <li
                v-for="item in navigationItems"
                :key="item.link"
                class="baseColor"
            >
              <a :href="item.link" @click="handleNavClick(item, $event)">{{ item.title }}</a>
            </li>
          </ul>
        </v-col>
        <v-col cols="12" md="5" class="text-center footer-block">
          <h4>Контакты</h4>
          <p>{{ contactInfo.address }}</p>
          <p><a :href="contactInfo.phoneHref" class="footer-link">{{ contactInfo.phone }}</a></p>
          <p><a :href="contactInfo.emailHref" class="footer-link">{{ contactInfo.email }}</a></p>
        </v-col>
      </v-row>
    </v-container>

    <div class="footer-bottom">
      <p>© {{ new Date().getFullYear() }} Художественный салон. Все права защищены.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { navigationItems } from "~/config/navigation";
import { contactInfo } from "~/config/contacts";
import { useNavScroll } from "~/config/useNavScroll";
const { handleNavClick } = useNavScroll();
</script>

<style scoped>
.logo-image-footer {
  width: 101px;
  height: 101px;
  margin-left: 70%;
}

.art-footer {
  background: var(--color-footer-bg);
  border-top: 1px solid var(--color-border-gray);
  margin-top: 30px;
}

.art-footer :deep(.v-row) {
  --v-row-gap: 12px;
}

.art-footer :deep(.v-row--density-default) {
  --v-col-gap-y: 5px;
}

.footer-block h4 {
  font-size: 11pt;
  margin-bottom: 12px;
  text-transform: uppercase;
  color: var(--color-white);
  letter-spacing: 1px;
  text-align: left;
}

.footer-block p,
.footer-block a {
  font-size: 11pt;
  color: var(--color-white);
  text-decoration: none;
  line-height: 1.1;
  text-align: left;
}

.footer-block ul {
  padding-left: 20px;
}

.footer-block li {
  text-align: left;
}

.footer-block li::marker {
  color: var(--color-primary);
}

.social-btn {
  opacity: 1 !important;
  transition: opacity 0.2s ease;
}

.social-btn:hover {
  opacity: 0.7 !important;
}

.footer-link {
  color: var(--color-white);
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.footer-link:hover {
  opacity: 0.8;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  font-size: 12px;
  color: var(--color-white);
}

@media (max-width: 900px) {
  .footer-block h4 {
    font-size: 10pt;
  }
}

@media (max-width: 600px) {
  .footer-block p,
  .footer-block a {
    font-size: 10pt;
  }
}

.social-row {
  margin-bottom: 20px;
}

.social-buttons {
  display: flex;
  flex-direction: row;
  gap: 16px;
  justify-content: center;
}

.invert-icon {
  filter: brightness(0) invert(1);
}

@media (max-width: 839px) {
  .logo-image-footer {
    margin: 0 auto;
  }

  .footer-block h4 {
    text-align: center;
  }

  .footer-block p,
  .footer-block a {
    text-align: center;
  }

  .footer-block ul {
    padding: 0;
    list-style: none;
  }

  .footer-block li {
    text-align: center;
  }
}

</style>