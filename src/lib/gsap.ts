"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

// GSAP 自 3.13（2025-04 Webflow 收购后）起全部插件免费商用，
// SplitText 与 ScrollTrigger 直接从 npm 包引入，无需 Club 授权。
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

export { gsap, ScrollTrigger, SplitText };
