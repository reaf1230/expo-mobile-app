import { View, Text } from 'react-native';

export default function DetailsScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 28 }}>詳細画面です</Text>
    </View>
  );
}