import { ref, watchEffect } from "vue";

const breakpoints = {
    sm: "(max-width: 678px)",
    md: "(max-width: 842px)",
    lg: "(max-width: 1124px)",
    xl: "(min-width: 1125px)",
};

const breakpointKeys = Object.keys(breakpoints); // ['sm', 'md', 'lg', 'xl']
const currentBreakpoint = ref(null);

const updateBreakpoint = () => {
    for (const key of breakpointKeys) {
        if (window.matchMedia(breakpoints[key]).matches) {
            currentBreakpoint.value = key;
        }
    }
};

const isActiveBreackpoint = (val) => {
    return breakpointKeys.indexOf(currentBreakpoint.value) > breakpointKeys.indexOf(val);
};

watchEffect(() => {
    updateBreakpoint();
    window.addEventListener("resize", updateBreakpoint);
});

export { breakpoints, currentBreakpoint, isActiveBreackpoint };
