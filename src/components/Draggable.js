import React, { useEffect } from "react";
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  runOnJS,
  useDerivedValue,
} from "react-native-reanimated";
import { PanGestureHandler } from "react-native-gesture-handler";
import { Dimensions } from "react-native";

const DEVICE_HEIGHT = Dimensions.get("window").height;

const DraggableView = ({
  children,
  maxHeight = 0.75 * DEVICE_HEIGHT,
  minHeight = 0.25 * DEVICE_HEIGHT,
  initValue = { x: 0, y: 0.45 * DEVICE_HEIGHT },
  onRelease = () => {},
  externalY, // Accept externalY as a shared value object
}) => {
  const x = useSharedValue(initValue.x || 0);
  const y = useSharedValue(initValue.y || 0);

  // Sync with external value when it changes
  useDerivedValue(() => {
    if (externalY !== undefined) {
      // This will run whenever externalY.value changes
      y.value = externalY.value;
    }
  }, [externalY]);

  // Set initial value on mount
  useEffect(() => {
    if (initValue?.y !== undefined) {
      y.value = initValue.y;
    }
  }, []);

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, ctx) => {
      ctx.startY = y.value;
    },
    onActive: (event, ctx) => {
      const newY = ctx.startY + event.translationY;
      // Constrain values during dragging for better user experience
      if (newY >= minHeight && newY <= maxHeight) {
        y.value = newY;
        
        // If externalY is provided, update it with the current value
        if (externalY) {
          externalY.value = newY;
        }
      }
    },
    onEnd: () => {
      // Apply spring animation with stronger tension for snappier motion
      if (y.value < minHeight) {
        y.value = withSpring(minHeight, { damping: 20, stiffness: 200 });
        if (externalY) externalY.value = withSpring(minHeight, { damping: 20, stiffness: 200 });
      } else if (y.value > maxHeight) {
        y.value = withSpring(maxHeight, { damping: 20, stiffness: 200 });
        if (externalY) externalY.value = withSpring(maxHeight, { damping: 20, stiffness: 200 });
      }
      runOnJS(onRelease)({ y: y.value });
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      position: 'absolute',
      left: 0,
      right: 0,
      transform: [{ translateY: y.value }],
    };
  });

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={animatedStyle}>{children}</Animated.View>
    </PanGestureHandler>
  );
};

export default DraggableView;