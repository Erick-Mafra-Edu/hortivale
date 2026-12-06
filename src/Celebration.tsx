import LottieView from 'lottie-react-native';
import { StyleSheet, View } from 'react-native';

const animation = require('../assets/animations/hortivale-celebracao.json');

export function Celebration({ onFinish }: { onFinish: () => void }) {
  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { zIndex: 1 }]}
    >
      <LottieView
        source={animation}
        autoPlay
        loop={false}
        style={StyleSheet.absoluteFill}
        onAnimationFinish={onFinish}
        onAnimationFailure={onFinish}
      />
    </View>
  );
}
