# Expo React Native Project (No EAS Build): Local Native Builds for Bluetooth

---

## Mermaid Workflow Diagram

```mermaid
graph TD
    A[Project Setup] --> B[Develop App Code]
    B --> C[Install Native Modules]
    C --> D[Prebuild Native Projects]
    D --> E[Configure Native Code]
    E --> F[Build & Test Locally]
    F --> G[QA Testing]
    G --> H[Distribute Builds]
    H --> I[Production Deployment]
    F --> J[Automated Testing]
    J --> G
```

---

## What is This Project?
This project is a React Native mobile application built using the Expo framework, but without using EAS Build. Instead, it relies on local native builds using `npx expo prebuild` and standard native build tools (Xcode, Android Studio) to support custom native modules such as Bluetooth.

---

## Key Technologies
- **React Native:** Cross-platform mobile app development using JavaScript/TypeScript.
- **Expo:** Provides managed APIs, easy project setup, and a unified development experience.
- **npx expo prebuild:** Generates native iOS and Android projects from Expo config, enabling custom native code.
- **react-native-ble-plx / react-native-ble-manager:** Popular libraries for Bluetooth Low Energy (BLE) functionality in React Native.

---

## Project Structure
- **App code:** Written in JavaScript or TypeScript, using React Native components and Expo APIs.
- **Prebuild workflow:** Use `npx expo prebuild` to generate `ios/` and `android/` folders for native code.
- **Native modules:** Add custom native libraries (e.g., Bluetooth) by installing them and running prebuild.
- **Builds:** Use Xcode (iOS) and Android Studio/Gradle (Android) for local builds and signing.

---

## Why Use Expo + Local Native Builds?
- **Custom native support:** Add any React Native library with native code (e.g., Bluetooth) without EAS Build.
- **Full control:** Directly edit native code and configuration as needed.
- **Expo APIs:** Continue to use Expo's managed APIs and config plugins.
- **No cloud dependency:** All builds and signing are performed locally.
- **Expo enhancements:** You still benefit from most Expo enhancements, such as:
    - OTA updates with Expo Updates (requires manual integration)
    - Expo modules (camera, notifications, sensors, etc.)
    - Config plugins for native configuration
    - Expo CLI developer experience
    - Note: Cloud-only features (EAS Update dashboard, EAS Submit automation) require EAS Build, but the core Expo Updates functionality is available.

---

## Typical Workflow
1. **Develop:** Use Expo CLI for fast local development and testing (with Expo Go for non-native code).
2. **Install native modules:** Add Bluetooth libraries (e.g., `react-native-ble-plx` or `react-native-ble-manager`).
3. **Prebuild:** Run `npx expo prebuild` to generate native projects with the installed modules.
4. **Configure native code:** Make any required changes in `ios/` and `android/` folders if needed.
5. **Build and test:** Use Xcode (iOS) and Android Studio (Android) to build, sign, and test the app on devices/simulators.
6. **Distribute:** Manually upload builds to app stores or distribute to testers via TestFlight, Firebase App Distribution, or similar services.

---

## Platform Requirements for Local Native Builds

### For iOS Development:
- **Mac required:** You must have a Mac with Xcode installed to build iOS apps locally.
- **Xcode:** Download from the Mac App Store (free).
- **iOS Simulator:** Included with Xcode for testing.
- **Physical device testing:** Requires Apple Developer account (free tier available for testing, paid for App Store distribution).

### For Android Development:
- **Any platform works:** You can build Android apps on macOS, Windows, or Linux.
- **Android Studio:** Required for Android development and building (free, cross-platform).
- **Android SDK:** Included with Android Studio.
- **Android Emulator:** Included with Android Studio for testing.
- **Physical device testing:** No developer account required for testing; Google Play Developer account ($25 one-time fee) required for store distribution.

### Summary:
If you want to build for both iOS and Android locally, you need a Mac. If you only need Android, any computer will work.

---

## When to Use This Approach
- You want to use Expo but need custom native modules (e.g., Bluetooth) without EAS Build.
- You prefer or require local builds and signing (e.g., for security or compliance reasons).
- You are comfortable managing native code and build tools.

---

## Bluetooth Integration
- **Install a Bluetooth library (choose one):**
  ```bash
  # Option 1: react-native-ble-plx (recommended, more actively maintained)
  npm install react-native-ble-plx
  
  # Option 2: react-native-ble-manager (alternative)
  npm install react-native-ble-manager
  
  # Then generate native projects
  npx expo prebuild
  ```
- **Permissions:** Configure Bluetooth permissions in `app.json`/`app.config.js` using config plugins or manually in native project files.
- **Usage:** Use the library in your React Native code to scan, connect, and interact with BLE devices.
- **Important:** After adding Bluetooth libraries, you cannot use Expo Go for testing. You must build and run the app locally using Xcode or Android Studio.

---

## Pros and Cons: Local Native Builds vs. EAS Build

| Aspect                        | Local Native Builds (No EAS Build)                                                                 | EAS Build (Cloud)                                                                                 |
|-------------------------------|---------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------|
| **Build Management**          | Manual, requires Xcode/Android Studio and local signing                                            | Automated, cloud-based, no local native setup required                                            |
| **Platform Requirements**     | Mac required for iOS builds; Android can be built on Mac, Windows, or Linux                        | Any OS can trigger iOS/Android builds                                                             |
| **CI/CD Integration**         | More complex, must set up and maintain local build agents                                          | Simple, cloud-based, integrates easily with CI/CD pipelines                                       |
| **Expo Enhancements**         | Most Expo features available (OTA updates, Expo modules, config plugins, CLI)                      | All Expo features, including cloud-only features (EAS Update, EAS Submit)                         |
| **Custom Native Modules**     | Supported via prebuild and manual native code management                                           | Supported via config plugins and prebuild, easier integration                                     |
| **Bluetooth Integration**     | Fully supported via prebuild and manual native code management                                     | Fully supported via config plugins and prebuild, easier integration and maintenance                |
| **Development Testing**       | Local device/simulator testing, must manage builds and deployment manually. QA testing is more manual: testers need local builds or ad-hoc distribution, and sharing builds with QA is less streamlined. | EAS Dev/Preview builds, easier sharing and device testing, cloud-based distribution. QA can access builds via links, making testing and feedback cycles faster and more scalable. |
| **Unit & E2E Testing**        | Full support, but CI/CD setup and device farm integration is manual                                | Full support, easier to integrate with cloud CI/CD and device testing services                    |
| **Build Consistency**         | Can vary between developer machines                                                               | Consistent, reproducible builds in the cloud                                                      |
| **Distribution**              | Manual upload to app stores or testers                                                             | Automated with EAS Submit                                                                         |
| **Build History/Artifacts**   | Must manage locally                                                                               | Cloud dashboard for build history, logs, and artifacts                                            |
| **Expo Feature Roadmap**      | Some new features/plugins may require EAS Build                                                    | Full access to all new Expo features and plugins                                                  |
| **Price**                     | Free (except for your own hardware/software costs)                                                 | Paid (EAS Build requires a subscription for production/cloud builds)                              |

---

## Opportunities for AI to Accelerate No EAS Build Development

AI-powered tools and assistants can significantly speed up and streamline the development process for Expo React Native projects using local native builds. Here are some key opportunities:

### 1. Automated Code Generation
- **Component and Screen Scaffolding:** Instantly generate React Native components, screens, navigation structures, and hooks based on requirements or design specs.
- **BLE Logic Templates:** Generate boilerplate code for Bluetooth scanning, connection, and data transfer using libraries like `react-native-ble-plx`.

### 2. AI-Assisted Troubleshooting and Debugging
- **Error Explanation:** Quickly interpret native and JavaScript error messages, including Xcode/Gradle build errors, and suggest actionable fixes.
- **Stack Trace Analysis:** Analyze stack traces and recommend likely root causes and solutions.

### 3. Automated Documentation
- **Code Commenting:** Generate or improve code comments and JSDoc/TypeScript annotations for better maintainability.
- **README and Setup Guides:** Draft project documentation, setup instructions, and onboarding guides tailored to your codebase.

### 4. Test Generation
- **Unit and Integration Tests:** Automatically generate Jest or React Native Testing Library tests for components, hooks, and BLE logic.
- **E2E Test Scripts:** Create Detox or Appium scripts for automated device testing.

### 5. Dependency and Config Management
- **Config Plugin Suggestions:** Recommend and help configure Expo config plugins for native modules (e.g., Bluetooth permissions, background modes).
- **Dependency Updates:** Suggest and automate safe dependency upgrades and resolve compatibility issues.

### 6. Native Code Integration Guidance
- **iOS/Android Native Edits:** Provide step-by-step instructions or code snippets for modifying native files (e.g., Info.plist, AndroidManifest.xml) for BLE and other modules.
- **Linking and Permissions:** Guide on linking native modules and setting up required permissions.

### 7. Build and Deployment Automation
- **Script Generation:** Generate scripts for local build, signing, and distribution workflows (Xcode, Fastlane, Gradle, Play Store upload, etc.).
- **CI/CD Pipeline Templates:** Provide templates for setting up local or cloud-based CI/CD pipelines tailored to the no EAS workflow.

### 8. Code Review and Refactoring
- **Automated Reviews:** Use AI to review pull requests for bugs, anti-patterns, and code quality issues.
- **Refactoring Suggestions:** Recommend improvements for performance, readability, and maintainability.

### 9. AI-Powered Learning and Onboarding
- **Personalized Learning:** Offer targeted learning resources, code examples, and best practices based on the current project and developer experience.
- **Onboarding Assistance:** Generate onboarding checklists and environment setup guides for new team members.

---

**Summary:**
This approach lets you use Expo for development and APIs, while supporting custom native modules like Bluetooth through local native builds. You retain most Expo enhancements (OTA updates, Expo modules, config plugins, etc.), but some cloud-only features require EAS Build. It is ideal for teams that want Expo's benefits but need full native flexibility without relying on EAS Build. Leveraging AI throughout the no EAS Build workflow can reduce manual effort, minimize errors, and accelerate both development and onboarding. Integrating AI tools for code generation, troubleshooting, documentation, testing, and automation is especially valuable when managing the added complexity of local native builds.
