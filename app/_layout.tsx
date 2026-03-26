import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Switch,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';

export default function NovaTarefa() {
  // --- 1. ESTADOS (O Cérebro do App) ---
  const [email, setEmail] = useState('');
  const [titulo, setTitulo] = useState('');
  const [prioridade, setPrioridade] = useState(false);
  const [listaTarefas, setListaTarefas] = useState([]);
  const [valorConta, setValorConta] = useState('');

  // --- 2. LÓGICAS E FUNÇÕES ---
  const calcularGorjeta = () => {
    const valor = parseFloat(valorConta);
    return isNaN(valor) ? "0.00" : (valor * 0.10).toFixed(2);
  };

  const adicionarTarefa = () => {
    if (titulo.trim() === '') return;
    const novaTarefa = {
      id: Math.random().toString(),
      nome: titulo,
      urgente: prioridade
    };
    setListaTarefas([novaTarefa, ...listaTarefas]);
    setTitulo('');
    setPrioridade(false);
  };

  // --- 3. COMPONENTE DO TOPO (Formulários) ---
  // Ele fica aqui dentro para conseguir usar o 'email', 'setTitulo', etc.
  const CabecalhoFormularios = () => (
    <View>
      <Text style={styles.header}>App Multi-Tarefas</Text>

      {/* SEÇÃO 1: NOVA TAREFA */}
      <View style={styles.formulario}>
        <Text style={styles.cardTitle}>📝 Nova Tarefa</Text>
        <TextInput
          style={styles.input}
          placeholder="O que precisa ser feito?"
          onChangeText={setTitulo}
          value={titulo}
        />
        <View style={styles.row}>
          <Text>Tarefa Urgente?</Text>
          <Switch
            value={prioridade}
            onValueChange={(valor) => setPrioridade(valor)}
          />
        </View>
        <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>ADICIONAR TAREFA</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.divisor} />

      {/* SEÇÃO 2: LOGIN (ATIVIDADE 3) */}
      <View style={styles.emailCard}>
        <Text style={styles.cardTitle}>Digite seu e-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="seu-email@gmail.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none" // Resolve o problema da letra maiúscula
          keyboardType="email-address"
          autoCorrect={false}
        />
        <Text style={styles.statusTag}>Digitando: {email}</Text>
      </View>

      <View style={styles.divisor} />

      {/* SEÇÃO 3: GORJETA (ATIVIDADE 2) */}
      <View style={styles.calculadoraCard}>
        <Text style={styles.cardTitle}>Gorjeta</Text>
        <TextInput
          style={styles.input}
          placeholder="Valor da conta (ex: 100)"
          keyboardType="numeric" // Teclado só de números
          value={valorConta}
          onChangeText={setValorConta}
        />
        <Text style={styles.resultadoGorjeta}>
          Gorjeta (10%): R$ {calcularGorjeta()}
        </Text>
      </View>

      <Text style={styles.subHeader}>Minhas Tarefas ({listaTarefas.length})</Text>
    </View>
  );

  // --- 4. RENDERIZAÇÃO PRINCIPAL ---
  return (
    <View style={styles.container}>
      <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={CabecalhoFormularios}
        renderItem={({ item }) => (
          <View style={[styles.card, item.urgente ? styles.cardUrgente : styles.cardNormal]}>
            <Text style={styles.cardText}>{item.nome}</Text>
            <Text style={styles.statusTag}>
              {item.urgente ? "🔴 URGENTE" : "🟢 Normal"}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa cadastrada.</Text>}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

// --- 5. ESTILOS (O Look do App) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center'
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333'
  },
  formulario: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 3,
  },
  emailCard: {
    backgroundColor: '#F3E5F5',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CE93D8'
  },
  calculadoraCard: {
    backgroundColor: '#E3F2FD',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#90CAF9'
  },
  input: {
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginBottom: 10,
    padding: 8,
    fontSize: 16,
    backgroundColor: '#fff'
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#2196F3',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  resultadoGorjeta: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 5
  },
  divisor: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 15
  },
  subHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#666',
  },
  card: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  cardNormal: { borderLeftWidth: 5, borderLeftColor: '#4CAF50' },
  cardUrgente: { borderLeftWidth: 5, borderLeftColor: '#F44336' },
  cardText: { fontSize: 16, color: '#333', flex: 1 },
  statusTag: { fontSize: 12, fontWeight: 'bold', color: '#666' },
  vazio: { textAlign: 'center', marginTop: 20, color: '#999', fontStyle: 'italic' }
});