import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

export default function App() {
  const [tela, setTela] = useState('boasVindas');

  const [nome, setNome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  const cadastrar = () => {
    if (!nome || !dataNascimento || !email || !telefone) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }

    Alert.alert(
      'Cadastro Realizado!',
      `Nome: ${nome}
Data de Nascimento: ${dataNascimento}
Email: ${email}
Telefone: ${telefone}`
    );
  };

  if (tela === 'boasVindas') {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>Bem-vindo ao Aplicativo</Text>

        <Text style={styles.texto}>
          Projeto desenvolvido com React Native e Expo.
        </Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => setTela('cadastro')}
        >
          <Text style={styles.textoBotao}>Ir para Cadastro</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.containerCadastro}>
      <Text style={styles.titulo}>Cadastro de Usuário</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome Completo"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Data de Nascimento (DD/MM/AAAA)"
        value={dataNascimento}
        onChangeText={setDataNascimento}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Telefone"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />

      <TouchableOpacity style={styles.botao} onPress={cadastrar}>
        <Text style={styles.textoBotao}>Cadastrar</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.botao, styles.botaoVoltar]}
        onPress={() => setTela('boasVindas')}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  containerCadastro: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    justifyContent: 'center',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 20,
    textAlign: 'center',
  },

  texto: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },

  input: {
    borderWidth: 1,
    borderColor: '#BDBDBD',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#F9F9F9',
  },

  botao: {
    backgroundColor: '#1565C0',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  botaoVoltar: {
    backgroundColor: '#757575',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});