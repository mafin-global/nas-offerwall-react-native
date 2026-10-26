# React Native 0.87 업그레이드

기존 0.80.1에서 0.87 계열 패치 버전인 0.87.1로 변경했습니다.

## 개발 환경

- Node.js: `^22.13.0 || ^24.3.0 || >=26.0.0` (로컬 Node 24 사용)
- Yarn: 1.22.22
- Android: JDK 17, Gradle 9.4.1, AGP 9.2.1, Kotlin 2.2.0
- Android SDK: compileSdk / Build Tools 37, targetSdk 36, minSdk 24
- Android NDK: 27.1.12297006
- iOS: 최소 15.1; React Native 스크립트의 최소 Xcode 요구사항은 16.1

## 변경 사항

- React 19.2.3 및 React Native 관련 preset/config 패키지 0.87.1 적용
- Community CLI 20.2.0, TypeScript 6 적용
- Android Application의 진입점을 `ReactHost` 기반 공식 템플릿으로 변경
- AGP 9에서 기존 네이티브 모듈을 지원하도록 공식 템플릿의 `android.builtInKotlin=false`, `android.newDsl=false` 적용
- `react-native-screens` 4.30.0 적용 (이전 4.18.0 고정은 RN 0.80용)
- 아이콘 패키지 14.0.0 적용: RN 0.87에서 이동한 AssetRegistry에 대응
- 스타일 객체를 생성 후 수정하던 부분을 읽기 전용 스타일 타입에 맞게 변경
- AppState 초기 상태 및 FlatList 헤더의 새 타입 정의 반영
- Jest preset을 `@react-native/jest-preset`으로 변경
- iOS Pods 및 lockfile 갱신

`nas-offerwall-sdk-react-native` 1.0.4가 사용하는 Android `kr.mafin:naswallkit:2.0.8`은 유지합니다.

## 설치 및 빌드

```sh
nvm use 24
# 저장소 루트
yarn install --frozen-lockfile
yarn tsc --noEmit
yarn lint

# Android
cd android
./gradlew :app:assembleDebug

# iOS (저장소 루트에서)
cd ios
pod install
```

참고: 기존 release 설정은 debug 키로 서명하므로 스토어 배포 시 별도 서명 설정이 필요합니다.

## 근거

- [React Native 0.87 공식 템플릿](https://github.com/react-native-community/template/tree/0.87-stable/template)
- [react-native-screens 호환표](https://github.com/software-mansion/react-native-screens#supported-react-native-version)

## 검증 결과 (2026-10-26)

- `yarn install`: 성공
- `yarn tsc --noEmit`: 성공
- `yarn lint`: 오류 0개, 기존 경고 8개
- Android production JavaScript 번들 생성: 성공
- Android `:app:assembleDebug`: 전체 기본 ABI 빌드 성공
- Gradle `dependencyInsight`: `kr.mafin:naswallkit:2.0.8` 선택 확인
- Android API 34 테스트 에뮬레이터: APK 설치, 초기 화면/아이콘 렌더링, 프로세스 유지 확인; ReactNativeJS/AndroidRuntime 오류 로그 없음
- SDK 초기화: 기본 `YOUR_APP_KEY` 설정에서 키 형식 오류(-101)를 정상 표시. 유효한 키를 사용한 초기화 및 광고/적립 동작은 미검증
- iOS `pod install`: 성공
- iOS Debug 시뮬레이터용 `xcodebuild`: 성공 (`CODE_SIGNING_ALLOWED=NO`)
- iOS 27 실행: Scene 생명주기 전환 후 iPhone 18 Pro 시뮬레이터에서 초기 화면 표시 및 프로세스 유지 확인. 실제 광고 참여/적립은 미검증
- 스토어 배포용 서명 및 release 네이티브 빌드: 미검증


## iOS 27 실행 직후 종료 수정 (2026-10-26)

크래시 스택의 `UIApplicationEvaluateRuntimeIssueForNoSceneLifecycleAdoption`은 Scene 생명주기가 없는 앱의 실행을 UIKit이 중단한 기록입니다. Xcode 27 / iOS 27 SDK 환경에서는 기존 AppDelegate의 창 생성 방식만으로 실행할 수 없습니다.

- `Info.plist`에 `UIApplicationSceneManifest`와 단일 Scene 설정 추가
- 기존 `AppDelegate.swift`에 `SceneDelegate`를 정의하고 `UIWindow(windowScene:)`에서 React Native 시작
- React Native factory/delegate와 window를 SceneDelegate에서 보유
- AppDelegate의 초기 launch options는 기존처럼 React Native factory에 전달
- 시뮬레이터용 Xcode 빌드 성공, 크래시가 발생한 동일 iOS 27 시뮬레이터에서 수정 앱 실행 확인
- UIKit의 기존 `UIApplication.statusBarStyle` 관련 경고는 남아 있으나 이번 즉시 종료 스택은 재발하지 않음

[Apple Scene 생명주기 전환 문서](https://developer.apple.com/documentation/uikit/transitioning-to-the-uikit-scene-based-life-cycle)
