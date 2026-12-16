import LottieImport from "lottie-react";
import type { ComponentProps } from "react";

// The preview's CommonJS loader can wrap the package default in a namespace.
const LottieComponent = typeof LottieImport === "function"
  ? LottieImport
  : (LottieImport as unknown as { default: typeof LottieImport }).default;

const LottieAnimation = (props: ComponentProps<typeof LottieImport>) => <LottieComponent {...props} />;
export default LottieAnimation;
