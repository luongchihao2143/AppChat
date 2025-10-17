# AppChat - AI Coding Agent Instructions

## Project Overview

AppChat is a React Native app built with Expo and TypeScript, using file-based routing via `expo-router`. The app features a tab-based navigation structure with cross-platform support (iOS, Android, Web).

## Architecture & Navigation

- **File-based routing**: App structure follows Expo Router conventions in the `app/` directory
- **Navigation hierarchy**: `app/_layout.tsx` (root) → `app/(tabs)/_layout.tsx` (tab navigation) → screen files
- **Anchor route**: Tab layout anchored at `(tabs)` group via `unstable_settings.anchor`
- **Screen types**: Standard tabs (`index.tsx`, `explore.tsx`) and modal presentation (`modal.tsx`)

## Key Development Patterns

### Theming & Styling

- **Centralized theme**: `constants/theme.ts` defines `Colors` and `Fonts` for light/dark modes
- **Themed components**: Prefix components with "Themed" (e.g., `ThemedView`, `ThemedText`)
- **Hook pattern**: Use `useThemeColor()` for dynamic color resolution based on scheme
- **Platform-specific**: Leverage `Platform.select()` for platform-specific configurations

### Component Architecture

- **UI components**: Store reusable UI in `components/ui/` (e.g., `icon-symbol.tsx`)
- **Cross-platform icons**: `IconSymbol` component maps SF Symbols (iOS) to Material Icons (Android/Web)
- **Haptic feedback**: Use `HapticTab` wrapper for iOS-specific haptic feedback on tab presses
- **Import aliases**: Use `@/` prefix for imports (configured in `tsconfig.json`)

### Essential Commands

```bash
# Development
npx expo start              # Start development server
npm run android            # Launch on Android
npm run ios               # Launch on iOS
npm run web               # Launch web version
npm run lint              # Run ESLint

# Project reset
npm run reset-project     # Move current code to app-example/, create blank app/
```

### Code Quality & Conventions

- **ESLint**: Uses `eslint-config-expo` with strict TypeScript enforcement
- **Component exports**: Default exports for screens, named exports for reusable components
- **Props typing**: Extend base component props (e.g., `ViewProps & { lightColor?: string }`)
- **Platform conditionals**: Use `process.env.EXPO_OS` for runtime platform detection

### File Organization Principles

- **Screens**: Place in `app/` directory following router conventions
- **Components**: Categorize into `components/` (general) and `components/ui/` (UI primitives)
- **Hooks**: Custom hooks in `hooks/` directory with platform-specific variants (`.web.ts`)
- **Constants**: Shared values and themes in `constants/`
- **Assets**: Images and static files in `assets/images/`

### Integration Points

- **Navigation**: React Navigation with Expo Router for file-based routing
- **Images**: Use `expo-image` for optimized image handling
- **Icons**: Expo Vector Icons with SF Symbols support via `expo-symbols`
- **Animations**: React Native Reanimated v4 for complex animations
- **Gestures**: React Native Gesture Handler for touch interactions

### Development Workflow

1. Modify files in `app/` for routing changes
2. Use themed components for consistent styling across light/dark modes
3. Test on multiple platforms using appropriate npm scripts
4. Leverage platform-specific code when needed (haptics, icons, fonts)
5. Follow import alias patterns for cleaner code organization

### Key Files to Reference

- `app/_layout.tsx` - Root navigation setup and theme provider
- `app/(tabs)/_layout.tsx` - Tab navigation configuration
- `constants/theme.ts` - Color and font definitions
- `components/ui/icon-symbol.tsx` - Cross-platform icon mapping pattern
- `tsconfig.json` - Import path aliases and TypeScript config
