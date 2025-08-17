import Button from "@/components/Button";
import { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  StyleSheet,
  View
} from "react-native";

export default function HomeScreen() {
  const positionX = useRef(new Animated.Value(0)).current;
  const positionY = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const rotate = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const [visible, setVisible] = useState(true);

  const rotateValue = useRef(0);
  const scaleValue = useRef(1);

  rotate.addListener(({ value }) => {
    rotateValue.current = value;
  });
  scale.addListener(({ value }) => {
    scaleValue.current = value;
  });

  // Move left
  const moveLeft = () => {
    Animated.timing(positionX, {
      toValue: -100,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  // Move right
  const moveRight = () => {
    Animated.timing(positionX, {
      toValue: 100,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  // Jump (move up then down)
  const jump = () => {
    Animated.sequence([
      Animated.timing(positionY, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(positionY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Reset position, scale, rotate
  const reset = () => {
    Animated.parallel([
      Animated.timing(positionX, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(positionY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(rotate, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
    setVisible(true);
  };

  // Hide / Show
  const toggleVisibility = () => {
    setVisible(!visible);
    Animated.timing(opacity, {
      toValue: visible ? 0 : 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Rotate left
  const rotateLeft = () => {
    Animated.timing(rotate, {
      toValue: rotateValue.current - 45,
      duration: 400,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  // Rotate right
  const rotateRight = () => {
    Animated.timing(rotate, {
      toValue: rotateValue.current + 45,
      duration: 400,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };

  // Bigger
  const bigger = () => {
    Animated.timing(scale, {
      toValue: scaleValue.current + 0.2,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  // Smaller
  const smaller = () => {
    Animated.timing(scale, {
      toValue: Math.max(0.2, scaleValue.current - 0.2),
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const rotateInterpolate = rotate.interpolate({
    inputRange: [-360, 360],
    outputRange: ["-360deg", "360deg"],
  });

  return (
    <>
      <View style={styles.screen}>
        <Animated.Image
          source={require("@/assets/images/Hero Knight by Sven.gif")} // GIF trong thư mục assets
          style={[
            { width: 200, height: 200 },
            styles.charactor,
            {
              opacity,
              transform: [
                { translateX: positionX },
                { translateY: positionY },
                { scale },
                { rotate: rotateInterpolate },
              ],
            },
          ]}
        />
        <View style={[styles.controllers, styles.borderDash]}>
          <View style={[styles.innerBoder, styles.gap12]}>
            <Button customStyle={styles.buttons} label="Left" onPress={moveLeft}></Button>
            <Button customStyle={styles.buttons} label="Jump" onPress={jump}></Button>
            <Button customStyle={styles.buttons} label="Right" onPress={moveRight}></Button>
            <Button customStyle={styles.buttons} label="Hide/Show" onPress={toggleVisibility}></Button>
            <Button customStyle={styles.buttons} label="Reset" onPress={reset}></Button>
            <Button customStyle={styles.buttons} label="Rotate L" onPress={rotateLeft}></Button>
            <Button customStyle={styles.buttons} label="Rotate R" onPress={rotateRight}></Button>
          </View>
        </View>
      </View>
    </>
  );
}
const { width } = Dimensions.get("window");
const inbound = width - 32;

const styles = StyleSheet.create({
  screen: {
    backgroundColor: "#0b425f",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  charactor: {},
  controllers: {
    height: 500,
    width: inbound,
    padding: 5,
  },
  innerBoder: {
    height: "100%",
    width: "100%",
    borderWidth: 2,
    borderStyle: "dotted",
    borderRadius: 12,
    borderColor: "#337fa8ff",
    padding: 5,
  },
  borderDash: {
    borderWidth: 3,
    borderStyle: "dashed",
    borderRadius: 12,
    borderColor: "#337fa8ff",
  },
  gap12: {
    gap: 12
  },
  buttons: {
    height: 40,
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: "#32e3abff"
  }
});
