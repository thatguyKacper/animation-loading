## Animated Loading Indicators

This pattern uses the Web Animations API to display a loading indicator (e.g., a styled ring) while a `fetch` request is pending.

The API allows for the combination of multiple animations. For instance, a fade-in effect can be run simultaneously with an infinite rotation animation. Once the `fetch` Promise resolves, a fade-out animation is triggered. This ability to easily composite animations is a key advantage over a CSS-only implementation.