import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { useEffect } from 'react';

export default function App() {
  const r = useSharedValue(0);

  useEffect(() => {
    r.value = withSpring(100);
  }, []);

  const style = useAnimatedStyle(() => {
    return {
      width: r.value,
      height: r.value,
      backgroundColor: 'orange',
    };
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text>Expo Skia Project</Text>
        <StatusBar style="auto" />
        
        {/* Reanimated Verification */}
        <Animated.View style={[style, { marginTop: 20 }]} />
        
        {/* Skia Verification */}
        <Canvas style={{ width: 256, height: 256, marginTop: 20 }}>
          <Group>
            <Circle cx={128} cy={128} r={128} color="lightblue" />
            <Circle cx={128} cy={128} r={64} color="blue" />
          </Group>
        </Canvas>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
