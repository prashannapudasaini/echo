"use client";

import { useEffect, useLayoutEffect } from "react";

// Resolves the Next.js "useLayoutEffect does nothing on the server" warning
export const useIsomorphicLayoutEffect = 
  typeof window !== "undefined" ? useLayoutEffect : useEffect;