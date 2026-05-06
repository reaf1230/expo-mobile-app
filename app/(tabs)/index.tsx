import { View, Text, Pressable } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 28, color: 'red' }}>こんにちは！！</Text>

      <Pressable
        onPress={() => router.push('/details')}
        style={{
          backgroundColor: 'blue',
          paddingHorizontal: 20,
          paddingVertical: 12,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: 'white', fontSize: 16 }}>詳細へ</Text>
      </Pressable>
    </View>
  );
}