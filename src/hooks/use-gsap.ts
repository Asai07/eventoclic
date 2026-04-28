"use client";

import { useLayoutEffect } from "react";
import { gsap } from "@/lib/gsap";

export function useGsapEffect(effect: () => void, dependencies: any[] = []) {
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      effect();
    });
    
    return () => ctx.revert();
  }, dependencies);
}
