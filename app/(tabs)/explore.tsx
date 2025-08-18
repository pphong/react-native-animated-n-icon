import { StyleSheet, Text, View } from 'react-native';

import { IconSymbol } from '@/components/ui/IconSymbol';

export default function TabTwoScreen() {
  return (
    <>
      <View style={styles.iconContainer}>
        <Text style={styles.title}>Material Icon</Text>
        <IconSymbol size={45} name="e.square" color={"#7ede4f"} />
        <IconSymbol size={45} name="d.square" color={"#0da7c2"} />
        <IconSymbol size={45} name="apple.logo" color={"black"} />

        <Text style={styles.title}>Feather Icon</Text>
        <IconSymbol size={45} name="trash" color={"red"} />
        <IconSymbol size={45} name="pencil" color={"blue"} />
        <IconSymbol size={45} name="plus" color={"green"} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontWeight: 500,
    fontSize: 50
  }
});
