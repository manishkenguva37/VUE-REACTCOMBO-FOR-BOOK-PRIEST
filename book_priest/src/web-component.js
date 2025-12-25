import Vue from "vue";
import App from "./App.vue";
import ArtiquiUI from "artiqui/dist/artiqui.es.js"; // ✅ ES module import
// import "@/assets/sass2/main.scss"; // ✅ ensure this path is correct
import "@/assets/sass2/main.scss";
import "flatpickr/dist/flatpickr.min.css";


Vue.use(ArtiquiUI); // registers all components

class BookPriestElement extends HTMLElement {
  connectedCallback() {
    if (this._mounted) return; // avoid multiple mounts
    this._mounted = true;

    const mountPoint = document.createElement("div");
    // this.attachShadow({ mode: "open" }).appendChild(mountPoint);
    this.appendChild(mountPoint);


    new Vue({
      render: h => h(App)
    }).$mount(mountPoint);
  }
}

// Define the custom element
customElements.define("book-priest-app", BookPriestElement);












// import Vue from "vue";
// import wrap from "@vue/web-component-wrapper";
// import App from "./App.vue";

// // ✅ import router engine
// import routerEngine from "artiqui/dist/router-engine.es.js";

// // ✅ install AU components into THIS Vue instance
// routerEngine(Vue);

// Vue.config.productionTip = false;

// const BookPriestWC = wrap(Vue, App);

// window.customElements.define(
//   "book-priest-app",
//   BookPriestWC
// );





























// import Vue from "vue";
// import wrap from "@vue/web-component-wrapper";
// import App from "./App.vue";

// // ✅ IMPORT THE ENGINE
// import routerEngine from "artiqui/dist/router-engine.es.js";

// // ✅ EXECUTE IT *INSIDE* THE WEB COMPONENT CONTEXT
// routerEngine(Vue);

// Vue.config.productionTip = false;

// const BookPriestWC = wrap(Vue, App);

// window.customElements.define(
//   "book-priest-app",
//   BookPriestWC
// );





















// import Vue from "vue";
// import wrap from "@vue/web-component-wrapper";
// import App from "./App.vue";

// Vue.config.productionTip = false;

// const BookPriestWC = wrap(Vue, App);

// window.customElements.define(
//   "book-priest-app",
//   BookPriestWC
// );
