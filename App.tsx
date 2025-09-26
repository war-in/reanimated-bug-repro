/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { Button, StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import Container from './Container.tsx';
import { useState } from 'react';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const [isVisible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <View style={{marginTop: 50}}>
        <Button title='abcd' onPress={() => setVisible(!isVisible)}/>
      </View>
      {isVisible && <View style={{backgroundColor: 'green'}}>
        <Container turnOpacityOn={false}>
          <View style={{alignItems: "center", backgroundColor: 'red'}}>
            <Text>text 1</Text>
            <Text>text 2</Text>
          </View>
      </Container>
      </View>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
