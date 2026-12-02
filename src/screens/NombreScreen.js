import React, { useState, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, Animated, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../theme/colors';
import { fonts } from '../theme/fonts';
import { ui, radii } from '../theme/ui';
import { useJuego } from '../context/JuegoContext';
import BotonGlow from '../components/BotonGlow';
import PersonajeVivo from '../components/PersonajeVivo';
import FondoSimbolos from '../components/FondoSimbolos';

// Mismo formateo que guardarNombre, para mostrar el nombre correcto en la respuesta
const formatNombre = (raw) => {
  let l = (raw || '').trim();
  if (l.length > 15) l = l.slice(0, 15).trim();
  if (l.length < 2)  l = 'Caminante';
  return l.charAt(0).toUpperCase() + l.slice(1);
};

export default function NombreScreen({ navigation }) {
  const { guardarNombre } = useJuego();
  const [texto, setTexto] = useState('');
  const [foco, setFoco] = useState(false);
  const [fase, setFase] = useState('pregunta');   // 'pregunta' | 'respuesta'
  const [nombreFinal, setNombreFinal] = useState('');

  const respFade = useRef(new Animated.Value(0)).current;  // aparición de la respuesta
  const salto   = useRef(new Animated.Value(0)).current;   // salto del guía al responder

  const confirmar = async (raw) => {
    const disp = formatNombre(raw);
    guardarNombre(raw);
    setNombreFinal(disp);
    setFase('respuesta');

    Animated.parallel([
      Animated.timing(respFade, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(salto, { toValue: 1, duration: 280, useNativeDriver: true }),
        Animated.spring(salto, { toValue: 0, friction: 4, useNativeDriver: true }),
      ]),
    ]).start();

    // Decide destino respetando si ya vio la intro
    let destino = 'Intro';
    try {
      const visto = await AsyncStorage.getItem('intro_vista_v1');
      if (visto === '1') destino = 'MainTabs';
      else await AsyncStorage.setItem('intro_vista_v1', '1');
    } catch {}
    setTimeout(() => navigation.replace(destino), 2200);
  };

  const saltoY = salto.interpolate({ inputRange: [0, 1], outputRange: [0, -18] });
  const valido = texto.trim().length >= 2;

  return (
    <KeyboardAvoidingView style={s.bg} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <LinearGradient colors={colors.gradAurora} start={{ x: 0, y: 0 }} end={{ x: 0, y: 1 }} style={StyleSheet.absoluteFill} />
      <FondoSimbolos variante="inicio" />
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

        {/* El guía, de pie (figura recortada, sin aro); salta al confirmar el nombre */}
        <Animated.View style={[s.avatarWrap, { transform: [{ translateY: saltoY }] }]}>
          <PersonajeVivo personaje="taita-rimay" tamano={170} />
        </Animated.View>
        <View style={s.nombrePill}>
          <Text style={s.nombrePillTxt}>Taita Ipaín</Text>
        </View>

        {/* Globo de diálogo */}
        {fase === 'pregunta' ? (
          <View style={s.bubble}>
            <Text style={s.bubbleTxt}>
              Hola, soy Taita Ipaín, el guía de esta aventura.{'\n'}
              ¿Cómo te llamas tú, caminante?
            </Text>
          </View>
        ) : (
          <Animated.View style={[s.bubble, s.bubbleResp, { opacity: respFade }]}>
            <Text style={s.bubbleTxt}>
              ¡<Text style={s.nombreResp}>{nombreFinal}</Text>! Un buen nombre para un guardián de la lengua.
              Acompaña a Tercán en este recorrido...
            </Text>
          </Animated.View>
        )}

        {/* Input + botones (solo en fase pregunta) */}
        {fase === 'pregunta' && (
          <>
            <View style={[s.inputWrap, foco && s.inputWrapFoco]}>
              <TextInput
                style={s.input}
                placeholder="Tu nombre..."
                placeholderTextColor={colors.turquesaSuave}
                value={texto}
                onChangeText={setTexto}
                onFocus={() => setFoco(true)}
                onBlur={() => setFoco(false)}
                maxLength={15}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={() => valido && confirmar(texto)}
              />
            </View>

            <View style={s.btns}>
              <BotonGlow
                texto="Así me llamo"
                onPress={() => confirmar(texto)}
                variante="primario"
                tamano="lg"
                desactivado={!valido}
              />
              <BotonGlow
                texto="Prefiero no decirlo"
                onPress={() => confirmar('Caminante')}
                variante="fantasma"
                tamano="sm"
              />
            </View>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  bg:      { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24, gap: 4 },

  avatarWrap: { alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  nombrePill:    { ...ui.pill, alignSelf: 'center', marginTop: 0, marginBottom: 14 },
  nombrePillTxt: { ...ui.pillTxt, textTransform: 'uppercase' },

  bubble: {
    ...ui.card,
    marginBottom: 22,
    maxWidth: 360,
  },
  bubbleResp:  { borderColor: 'rgba(250,199,117,0.55)' },
  bubbleTxt:   { ...ui.bodyMed, textAlign: 'center', lineHeight: 23 },
  nombreResp:  { color: colors.doradoNeon, fontFamily: fonts.extra },

  inputWrap: {
    alignSelf: 'stretch', height: 52, justifyContent: 'center',
    backgroundColor: colors.nocheProfundo, borderRadius: radii.md,
    borderWidth: 2, borderColor: 'rgba(93,202,165,0.4)', marginBottom: 20,
  },
  // Solo cambia el borde: añadir sombra/elevación al enfocar hace que la Nueva
  // Arquitectura vuelva a crear la vista y el teclado pierde la conexión con el campo.
  inputWrapFoco: { borderColor: colors.turquesa },
  input: { paddingHorizontal: 16, fontSize: 20, color: colors.cielo, textAlign: 'center', fontFamily: fonts.bold },

  btns: { alignSelf: 'stretch', gap: 14, alignItems: 'center' },
});
