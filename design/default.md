---
name: Tilia
colors:
  # Base Palette (neutral grey, no brand direction)
  surface: "#ffffff"
  surface-dim: "#f2eee8"
  surface-bright: "#ffffff"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#ebe5dc"
  surface-container: "#e3dbd0"
  surface-container-high: "#cfc5b8"
  surface-container-highest: "#8d8478"
  on-surface: "#1f2d3a"
  on-surface-variant: "#4f5b66"
  outline: "#8d8f8f"
  outline-variant: "#e0d9cf"
  surface-tint: "#1f2d3a"

  # Semantic Tokens (graphite + light grey accent, replace per template)
  primary: "#1f2d3a"
  accent: "#d6e2e9"
  on-primary: "#ffffff"
  primary-container: "#d6e2e9"
  on-primary-container: "#1f2d3a"
  secondary: "#16212b"
  on-secondary: "#ffffff"
  secondary-container: "#d6e2e9"
  on-secondary-container: "#1f2d3a"
  tertiary: "#d9a048"
  on-tertiary: "#1f2d3a"
  tertiary-container: "#f6ead6"
  on-tertiary-container: "#1f2d3a"
  error: "#ef4444"
  on-error: "#ffffff"
  error-container: "#fee2e2"
  on-error-container: "#7f1d1d"
  success: "#15803d"
  on-success: "#ffffff"
  success-container: "#dcfce7"
  on-success-container: "#14532d"
  warning: "#b45309"
  on-warning: "#ffffff"
  warning-container: "#fef3c7"
  on-warning-container: "#78350f"
  info: "#2563eb"
  on-info: "#ffffff"
  info-container: "#dbeafe"
  on-info-container: "#1e3a8a"
  background: "#ffffff"
  on-background: "#1f2d3a"
  
  # Brand Compatibility Tokens (neutral placeholders, replace per template)
  brand-primary: "#1f2d3a"
  brand-accent: "#d6e2e9"
  brand-dark: "#16212b"
  brand-light: "#f2eee8"
  brand-cream: "#fbf9f5"

typography:
  display:
    fontFamily: 'Spectral, Georgia, serif'
    fontSize: 48px
    fontWeight: "400"
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline:
    fontFamily: 'Spectral, Georgia, serif'
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 1.2
  title:
    fontFamily: '"Source Sans 3 Variable", sans-serif'
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 1.4
  body:
    fontFamily: '"Source Sans 3 Variable", sans-serif'
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 1.5
  label:
    fontFamily: '"Source Sans 3 Variable", sans-serif'
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 1

rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1.25rem
  xl: 2rem
  full: 9999px

spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 32px
  xl: 64px
  container-px: "clamp(1.25rem, 0.5rem + 4.5vw, 6rem)"
  frame-px: "clamp(0.5rem, 0.25rem + 0.8vw, 1rem)"
  container-max: "110rem"
  frame-max: "90rem"
  section-py: "5rem"

elevation:
  soft: "0 1px 2px rgb(31 45 58 / 0.04), 0 10px 28px -16px rgb(31 45 58 / 0.22)"
  strong: "0 2px 4px rgb(31 45 58 / 0.05), 0 24px 48px -20px rgb(31 45 58 / 0.28)"

ui:
  text-on-light: "#1f2d3a"
  text-on-light-subtle: "rgba(31, 45, 58, 0.74)"
  type-lead-tracking: "normal"
  type-lead-leading: "1.6"
  type-body-leading: "1.6"
  type-heading-tracking: "-0.02em"
  button-radius: "9999px"
  button-hover-effect: "lift"
  bg-base: "var(--color-surface-container-low)"
  bg-page: "var(--color-brand-light)"
  bg-surface: "var(--color-surface)"
  bg-accent: "var(--color-brand-primary)"

fonts:
  sans: '"Source Sans 3 Variable", sans-serif'
  heading: 'Spectral, Georgia, serif'

animations:
  scroll: "scroll 30s linear infinite"
---

# Tilia Design System

Modern, clean, and professional design system.

## 🚫 Banned UI Patterns
- **Pulsing Accent Dots**: Never use `animate-pulse` on small decorative dots or notification markers. They are considered distracting and unprofessional ("nei nawidze czegos takiego").
