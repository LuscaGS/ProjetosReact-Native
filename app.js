import React, { useRef } from 'react';
import { StatusBar, View, Text, FlatList, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useFocusEffect, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

const data = {
  pizzas: [
    { id: 'p1', name: 'Margherita', desc: 'Molho de tomate, mussarela e manjericão fresco', price: 'R$ 68,00', img: 'https://static.wixstatic.com/media/bd705b_0d267ffe0ff8401ca6aa0a4f296f98c9~mv2.jpg/v1/fit/w_1000%2Ch_1000%2Cal_c%2Cq_80/file.jpg' },
    { id: 'p2', name: 'Pepperoni', desc: 'Pepperoni, mussarela e orégano', price: 'R$ 64,00', img: 'https://www.sortirambnens.com/wp-content/uploads/2019/02/pizza-de-peperoni.jpg' },
    { id: 'p3', name: 'Atum', desc: 'Atum com cebola', price: 'R$ 60,00', img:'https://www.maisreceitas.com/wp-content/upload/2013/09/pizza-de-atum-3.jpg' },
    { id: 'p4', name: 'Calabresa', desc: 'Calabresa com cebola', price: 'R$ 58,00', img:'https://cdn6.campograndenews.com.br/uploads/noticias/2022/03/04/3cb5530b66938475b217183a18974de301f5b0fd.jpg' },
    { id: 'p5', name: 'Mussarela', desc: 'Molho de tomate com mussarela e orégano', price: 'R$58,00', img:'https://www.receiteria.com.br/wp-content/uploads/receitas-de-pizza-de-mussarela-1.jpg' },
  ],
  burgers: [
    { id: 'b1', name: 'X-Burguer', desc: 'Pão brioche, carne 180g, maionese, picles e mussarela', price: 'R$ 25,00', img: 'https://www.farmerboys.com/images/menu/jr-cheeseburger.jpg' },
    { id:'b2', name: 'Misto-Quente', desc:'Pão de forma, presunto e queijo', price:'R$20,00', img: 'https://receitasnotadez.com.br/wp-content/uploads/2020/02/Misto-Quente-1-768x524.jpg' },
    { id: 'b3', name: 'X-Bacon', desc: 'Pão brioche, carne 180g, alface, tomate, bacon e mussarela', price: 'R$ 30,00', img: 'https://simply-delicious-food.com/wp-content/uploads/2015/07/Bacon-and-cheese-burgers-3.jpg' },
    { id: 'b4', name: 'Hot-Dog', desc: 'Pão de hotdog, duas salsichas, mussarela, bacon e cheddar', price: 'R$ 40,00', img: 'https://receitason.com/wp-content/uploads/2023/03/cachorro-quente-completo.jpg' },
    { id: 'b5', name: 'X-Salada', desc: 'Pão brioche, carne 180g, alface, tomate e mussarela', price: 'R$28,00', img:'https://receitassupreme.net/wp-content/uploads/2022/04/75-1.jpg' },
  ],
  drinks: [
    { id: 'd1', name: 'Refrigerante 350ml', desc: 'Coca-Cola bem gelada', price: 'R$ 10,00', img: 'https://deuclick.com.br/wp-content/uploads/2021/05/coca-cola.png' },
    { id: 'd2', name: 'MilkShake', desc: 'Milkshake de chocolate', price:'R$20,00', img:'https://guiadacozinha.com.br/wp-content/uploads/2020/09/Milk-shake.jpg' },
    { id: 'd3', name: 'Suco Natural', desc: 'Suco de laranja natural 300ml', price: 'R$ 12,00', img: 'https://www.mundoboaforma.com.br/wp-content/uploads/2018/06/suco-de-laranja-capa.jpg' },
    { id: 'd4', name: 'Caipirinha', desc: 'Limão, cachaça e açucar', price: 'R$20,00', img: 'https://www.tastingtable.com/img/gallery/brazils-national-drink-caipirinha-features-a-historic-spirit/l-intro-1681808096.jpg' },
    { id: 'd5', name: 'Café', desc:'Café expresso', price:'R$10,00', img:'https://www.supremoarabica.com.br/wp-content/uploads/2019/04/10-curisoidades-sobre-o-caf%C3%A9.jpg' },
  ],
  desserts: [
    { id: 's1', name: 'Brownie', desc: 'Brownie de chocolate com sorvete de creme', price: 'R$ 12,00', img: 'https://receitasnotadez.com.br/wp-content/uploads/2020/02/receitas-brownie-scaled.jpg' },
    { id: 's2', name: 'Pudim', desc: 'Pudim de leite condensado tradicional', price: 'R$ 10,00', img: 'https://naminhapanela.com/wp-content/uploads/2019/12/Pudim_leite_condensado-3.jpg' },
    { id: 's3', name: 'Picolé', desc:'Refrescante sorvete picolé', price:'R$8,00', img:'https://www.guiadasemana.com.br/contentFiles/image/2016/12/FEA/galeria/53569_w840h525_1482516766picole-colorido.jpg' },
    { id: 's4', name: 'Brigadeiro', desc:'Brigadeiro de chocolate', price:'R$6,00', img:'https://i.pinimg.com/originals/f7/17/86/f717867788859803c92e8e6ce0d2c48d.jpg' },
    { id: 's5', name: 'Pé de moleque', desc:'Doce de amendoim e caramelo', price:'R$3,00', img:'https://s2.glbimg.com/PFpsln8wiWXk6TKi9yOR4tEIWUE=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_e84042ef78cb4708aeebdf1c68c6cbd6/internal_photos/bs/2021/U/R/RicTbkSgOAPKn4BJZdBg/pe-de-moleque.jpg' },
  ],
};

function ItemCard({ item }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.card}
      onPress={() => {} }
    >
      <Image source={{ uri: item.img }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.desc}>{item.desc}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>{item.price}</Text>
          <View style={styles.addButton}>
            <Ionicons name="add-circle" size={28} color="#e91e63" />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

function MenuScreen({ items }) {
  const flatListRef = useRef(null);

  useFocusEffect(
    React.useCallback(() => {
      flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
    }, [])
  );

  return (
    <FlatList
      ref={flatListRef}
      data={items}
      keyExtractor={(i) => i.id}
      renderItem={({ item }) => <ItemCard item={item} />}
      contentContainerStyle={{ paddingBottom: 32, padding: 16 }}
      showsVerticalScrollIndicator={false}
    />
  );
}

function PizzaScreen() { return <MenuScreen items={data.pizzas} />; }
function BurgerScreen() { return <MenuScreen items={data.burgers} />; }
function DrinksScreen() { return <MenuScreen items={data.drinks} />; }
function DessertsScreen() { return <MenuScreen items={data.desserts} />; }

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarActiveTintColor: '#e91e63',
          tabBarStyle: { backgroundColor: '#fff', height: 100, paddingBottom: 10 },
          tabBarIcon: ({ color }) => {
            let iconName;
            if (route.name === 'Pizzas') iconName = 'pizza-outline';
            else if (route.name === 'Lanches') iconName = 'fast-food-outline';
            else if (route.name === 'Bebidas') iconName = 'beer-outline';
            else if (route.name === 'Sobremesas') iconName = 'ice-cream-outline';
            return <Ionicons name={iconName} size={26} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Pizzas" component={PizzaScreen} />
        <Tab.Screen name="Lanches" component={BurgerScreen} />
        <Tab.Screen name="Bebidas" component={DrinksScreen} />
        <Tab.Screen name="Sobremesas" component={DessertsScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  image: { width: '100%', height: 200 },
  info: { padding: 14 },
  title: { fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 4 },
  desc: { fontSize: 15, color: '#ccc', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 18, fontWeight: '700', color: '#e91e63' },
  addButton: { backgroundColor: '#fff', borderRadius: 50, padding: 4 },
});
