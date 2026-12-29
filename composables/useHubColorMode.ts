/**
 * Reactive colour mode for the few things CSS custom properties cannot reach
 * (picking a light/dark logo file). Reads `data-color-mode` from <html> on
 * mount — the layer's inline script sets it before first paint — and follows
 * the layer's colour toggle through a MutationObserver, as the layer's
 * MermaidDiagram does. Everything else follows the mode through the tokens in
 * styles/_theme.css automatically.
 */
export type HubColorMode = "light" | "dark";

export function useHubColorMode() {
  const mode = useState<HubColorMode>("hub-color-mode", () => "light");

  onMounted(() => {
    const html = document.documentElement;
    const read = () => {
      mode.value =
        html.getAttribute("data-color-mode") === "dark" ? "dark" : "light";
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(html, {
      attributes: true,
      attributeFilter: ["data-color-mode"],
    });
    onBeforeUnmount(() => observer.disconnect());
  });

  return mode;
}
