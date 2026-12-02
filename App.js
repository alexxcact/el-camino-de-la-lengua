import React, { useEffect, useState, useCallback } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { Ionicons } from '@expo/vector-icons';
import {
  useFonts,
  Baloo2_400Regular,
  Baloo2_500Medium,
  Baloo2_600SemiBold,
  Baloo2_700Bold,
  Baloo2_800ExtraBold,
} from '@expo-google-fonts/baloo-2';
import { JuegoProvider } from './src/context/JuegoContext';
import { colors } from './src/theme/colors';
import { fonts } from './src/theme/fonts';
import { cargarSonidos } from './src/utils/sonidos';
import { estiloTabBar } from './src/theme/tabBar';

SplashScreen.preventAutoHideAsync().catch(() => {});

import BienvenidaScreen from './src/screens/BienvenidaScreen';
import NombreScreen     from './src/screens/NombreScreen';
import IntroScreen      from './src/screens/IntroScreen';
import FinalScreen      from './src/screens/FinalScreen';
import MapaScreen       from './src/screens/MapaScreen';
import MundoScreen      from './src/screens/MundoScreen';
import RetoDiarioScreen from './src/screens/RetoDiarioScreen';
import PracticaScreen   from './src/screens/PracticaScreen';
import DueloScreen      from './src/screens/DueloScreen';
import CinematicaScreen from './src/screens/CinematicaScreen';
import QuizScreen       from './src/screens/QuizScreen';
import EscuchaScreen    from './src/screens/EscuchaScreen';
import MemoriaScreen    from './src/screens/MemoriaScreen';
import RaicesScreen     from './src/screens/RaicesScreen';
import JuegosScreen     from './src/screens/JuegosScreen';
import ApellidoScreen   from './src/screens/ApellidoScreen';
import DiccionarioScreen from './src/screens/DiccionarioScreen';
import AvatarScreen     from './src/screens/AvatarScreen';
import EstadisticasScreen from './src/screens/EstadisticasScreen';
import CreditosScreen from './src/screens/CreditosScreen';
import VueloScreen from './src/screens/VueloScreen';
import { ParejasScreen, DictadoScreen } from './src/screens/MisionesScreen';
import { PerfilScreen }  from './src/screens/PerfilScreen';

const Tab        = createBottomTabNavigator();
const RootStack  = createStackNavigator();
const MapaStack  = createStackNavigator();
// Los navegadores se crean una sola vez (fuera de los componentes).
const JuegosStack = createStackNavigator();
const DiccionarioStack = createStackNavigator();
const PerfilStack = createStackNavigator();

const hdrOpts = {
  headerStyle:      { backgroundColor: colors.nocheHeader, shadowColor: 'transparent', elevation: 0 },
  headerTintColor:  colors.cielo,
  headerTitleStyle: { fontWeight: '900', fontSize: 17 },
};

function MapaStackScreen() {
  return (
    <MapaStack.Navigator screenOptions={hdrOpts}>
      <MapaStack.Screen name="Mapa"    component={MapaScreen}    options={{ headerShown: false }} />
      <MapaStack.Screen name="Mundo"   component={MundoScreen}   options={{ title: 'Mundo' }} />
      <MapaStack.Screen name="Cinematica" component={CinematicaScreen} options={{ headerShown: false }} />
      <MapaStack.Screen name="Quiz"    component={QuizScreen}    options={{ title: 'Quiz de palabras' }} />
      <MapaStack.Screen name="Parejas" component={ParejasScreen} options={{ title: 'Une las parejas' }} />
      <MapaStack.Screen name="Dictado" component={DictadoScreen} options={{ title: 'Dictado cultural' }} />
      <MapaStack.Screen name="Escucha" component={EscuchaScreen} options={{ title: 'Escucha y elige' }} />
      <MapaStack.Screen name="Memoria" component={MemoriaScreen} options={{ title: 'Memoria andina' }} />
    </MapaStack.Navigator>
  );
}

function JuegosStackScreen() {
  const Stack = JuegosStack;
  return (
    <Stack.Navigator screenOptions={hdrOpts}>
      <Stack.Screen name="JuegosMain" component={JuegosScreen} options={{ headerShown: false }} />
      <Stack.Screen name="RetoDiario" component={RetoDiarioScreen} options={{ title: 'Reto del día' }} />
      <Stack.Screen name="Practica" component={PracticaScreen} options={{ title: 'Práctica libre' }} />
      <Stack.Screen name="Raices"   component={RaicesScreen}   options={{ title: 'Raíces de la palabra' }} />
      <Stack.Screen name="Apellido" component={ApellidoScreen} options={{ title: 'El secreto de tu apellido' }} />
      <Stack.Screen name="Duelo"    component={DueloScreen}    options={{ headerShown: false }} />
      <Stack.Screen name="Vuelo"    component={VueloScreen}    options={{ headerShown: false }} />
      <Stack.Screen name="Quiz"     component={QuizScreen}     options={{ title: 'Quiz de palabras' }} />
      <Stack.Screen name="Parejas"  component={ParejasScreen}  options={{ title: 'Une las parejas' }} />
      <Stack.Screen name="Dictado"  component={DictadoScreen}  options={{ title: 'Dictado cultural' }} />
      <Stack.Screen name="Escucha"  component={EscuchaScreen}  options={{ title: 'Escucha y elige' }} />
      <Stack.Screen name="Memoria"  component={MemoriaScreen}  options={{ title: 'Memoria andina' }} />
    </Stack.Navigator>
  );
}

function DiccionarioStackScreen() {
  const Stack = DiccionarioStack;
  return (
    <Stack.Navigator screenOptions={hdrOpts}>
      <Stack.Screen name="DiccionarioMain" component={DiccionarioScreen} options={{ title: 'Diccionario Pasto' }} />
    </Stack.Navigator>
  );
}

function PerfilStackScreen() {
  const Stack = PerfilStack;
  return (
    <Stack.Navigator screenOptions={hdrOpts}>
      <Stack.Screen name="PerfilMain" component={PerfilScreen} options={{ title: 'Mi progreso' }} />
      <Stack.Screen name="Avatar"     component={AvatarScreen} options={{ title: 'Mi avatar' }} />
      <Stack.Screen name="Estadisticas" component={EstadisticasScreen} options={{ title: 'Mis estadísticas' }} />
      <Stack.Screen name="Creditos" component={CreditosScreen} options={{ title: 'Fuentes y créditos' }} />
    </Stack.Navigator>
  );
}

function TabIcon({ name, focused, color }) {
  return <Ionicons name={focused ? name : `${name}-outline`} size={24} color={color} />;
}

function MainTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: estiloTabBar(insets),
        tabBarActiveTintColor:   colors.doradoNeon,
        tabBarInactiveTintColor: colors.turquesaSuave,
        tabBarLabelStyle:        { fontSize: 10, fontFamily: fonts.bold },
      }}
    >
      <Tab.Screen name="MapaTab"       component={MapaStackScreen}
        options={{ title: 'Mapa',       tabBarIcon: ({ focused, color }) => <TabIcon name="map" focused={focused} color={color} /> }} />
      <Tab.Screen name="JuegosTab"     component={JuegosStackScreen}
        options={{ title: 'Juegos',     tabBarIcon: ({ focused, color }) => <TabIcon name="game-controller" focused={focused} color={color} /> }} />
      <Tab.Screen name="DiccionarioTab" component={DiccionarioStackScreen}
        options={{ title: 'Diccionario', tabBarIcon: ({ focused, color }) => <TabIcon name="library" focused={focused} color={color} /> }} />
      <Tab.Screen name="PerfilTab"     component={PerfilStackScreen}
        options={{ title: 'Progreso',   tabBarIcon: ({ focused, color }) => <TabIcon name="person" focused={focused} color={color} /> }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    Baloo2_400Regular,
    Baloo2_500Medium,
    Baloo2_600SemiBold,
    Baloo2_700Bold,
    Baloo2_800ExtraBold,
  });

  useEffect(() => { cargarSonidos(); }, []);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync().catch(() => {});
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      <JuegoProvider>
        <StatusBar style="light" />
        <NavigationContainer>
          <RootStack.Navigator screenOptions={{ headerShown: false }}>
            <RootStack.Screen name="Bienvenida" component={BienvenidaScreen} />
            <RootStack.Screen name="Nombre"     component={NombreScreen} />
            <RootStack.Screen name="Intro"      component={IntroScreen} />
            <RootStack.Screen name="MainTabs"   component={MainTabs} />
            <RootStack.Screen name="Final"      component={FinalScreen} />
          </RootStack.Navigator>
        </NavigationContainer>
      </JuegoProvider>
      </View>
    </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
