import { createApp } from "vue";
import App from "./App.vue";
import { worker } from "./mock/browser";

const main = async () => {
  await worker.start({
    onUnhandledRequest: "bypass",
  });
  createApp(App).mount("#app");
};

main();
