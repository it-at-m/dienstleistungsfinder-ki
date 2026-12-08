import components from "@muenchen.de/mde-frontend/css/components.css?inline";
import fonts from "@muenchen.de/mde-frontend/css/fonts.css?inline";
import layers from "@muenchen.de/mde-frontend/css/layers.css?inline";
import patternlab from "@muenchen.de/mde-frontend/css/patternlab.css?inline";
import tokens from "@muenchen.de/mde-frontend/css/tokens.css?inline";
import { defineCustomElement } from "vue";

import DLFSearchVueComponent from "@/dlf-search-webcomponent.ce.vue";

// Font faces must be available to the document hosting the shadow root.
if (!document.getElementById("dlf-mde-fonts")) {
  const style = document.createElement("style");
  style.id = "dlf-mde-fonts";
  style.textContent = fonts;
  document.head.appendChild(style);
}

// The package defines tokens on :root, which does not match inside a shadow root.
const widget = DLFSearchVueComponent as typeof DLFSearchVueComponent & {
  styles?: string[];
};
widget.styles = [
  layers,
  tokens.replaceAll(":root", ":host"),
  patternlab.replaceAll(":root", ":host"),
  components,
  ...(widget.styles ?? []),
];

// convert into custom element constructor
const DlfSearchWebcomponent = defineCustomElement(widget);

// register
customElements.define("dlf-search-webcomponent", DlfSearchWebcomponent);
