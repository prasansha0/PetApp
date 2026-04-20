import React from 'react';
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function App() {

  const products = [
    { id: 1, name: 'Dog Chew', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxxaJErsJc3NUwxV-leM9XiGx1NPGcDUEkcg&s' },
    { id: 2, name: 'Dog Food', img: 'https://media.istockphoto.com/id/1498237967/photo/dry-kibble-pet-food-dog-or-cat-food-on-old-table.jpg?s=612x612&w=0&k=20&c=BUsmDFq6SF80iSh9q4p3JXV76iIIrRTw7OY7o2cE_6Y=' },
    { id: 3, name: 'Cat House', img: 'https://media.istockphoto.com/id/870781508/photo/cat-house-isolated.jpg?s=612x612&w=0&k=20&c=k1iyOmDD4Pv90EgZKBgE7xesySN8Q06BfnPB0ftOR9M=' },
    { id: 4, name: 'Litter Box', img: 'https://media.istockphoto.com/id/1383192919/photo/blue-cat-litter-tray-isolated-on-white-with-grey-litter-and-a-scoop.jpg?s=612x612&w=0&k=20&c=Gd-aWFFih3XA0Ub10JNDL3YUH45Zj2cCsrzc6neyqxk=' },
    { id: 5, name: 'Cat Backpack', img: 'https://media.istockphoto.com/id/1269577806/photo/pet-carrier-backpack.jpg?s=612x612&w=0&k=20&c=Hd-JJpcAW5UhcXDV-z9x2jjbomF4bSx345YGr6zjeXY=' },
    { id: 6, name: 'Dog Leash', img: 'https://media.istockphoto.com/id/186725241/photo/dog-leash.jpg?s=612x612&w=0&k=20&c=0nx63drZ68d85WOMJqA11rXs3M2xvcIY_5d1VuM1WEc=' },
    { id: 7, name: 'Cat Toys', img: 'https://media.istockphoto.com/id/120093997/photo/feathered-pole-cat-toy.jpg?s=612x612&w=0&k=20&c=TGIIyWQmqB6yMLBkG7Z6tlunlVVzdn_n2XQcRJwLpHU=' },
    { id: 8, name: 'Food Bowl', img: 'https://media.istockphoto.com/id/147773667/photo/empty-cat-food-bowl.jpg?s=612x612&w=0&k=20&c=sI-TxqQSTQ_pd1TxL6J-xT9Bl4fVZFHUxK-F1ihp1Js=' },
    { id: 9, name: 'Water Dispenser', img: 'https://media.istockphoto.com/id/1518353585/photo/pet-cat-is-using-pet-water-dispenser-image-of-drinking-water-closeup-indoor-shot-sofa-and.jpg?s=612x612&w=is&k=20&c=8j80xGlQ3cu0EkYTZBgn2XjBLvAv5_XvQ0quiLfDOcU=' },
    { id: 10, name: 'Dog Bed', img: 'https://media.istockphoto.com/id/488640434/photo/pet-bed.jpg?s=612x612&w=0&k=20&c=uNd3EBKVNMdzt_OMGQ6VjaAV0YfCiC0PJ2s6ml-DW4k=' },
    { id: 11, name: 'Harness', img: 'https://media.istockphoto.com/id/153437293/photo/dog-harness.jpg?s=612x612&w=0&k=20&c=q-zq9jZMIFIGUYZskaK9wMzGvY5fFI6g5VdmsYjY8Gw=' },
    { id: 12, name: 'Collar', img: 'https://media.istockphoto.com/id/1783612667/photo/blank-black-and-white-dog-collar-with-plastic-buckle-mockup.jpg?s=612x612&w=0&k=20&c=bgs5VbJc2VL85Y0P4iTLHLiQKE0iXaErkT_ybGYalPs=' },
    { id: 13, name: 'Grooming Brush', img: 'https://media.istockphoto.com/id/471058010/photo/pet-grooming-brush.jpg?s=612x612&w=0&k=20&c=mYp4L7s6XjzOV_YvIO3bjD32zAoqp67dWSvBW5T1Hwc=' },
  ];
  const handleAddToCart = (name: string) => {
    Alert.alert('Cart', name + ' added to cart!');
  };
  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.logo}>PawCare</Text>

        <TextInput
          placeholder="🔍Search..."
          placeholderTextColor="#757373"
          style={styles.searchBar}
        />
        <TouchableOpacity>
          <Text style={styles.icon}>👤</Text>
        </TouchableOpacity>
      </View>


      <ScrollView contentContainerStyle={styles.scrollContent}>

        <TouchableOpacity style={styles.adoptCard}>
          <Text style={styles.adoptTitle}>Adopt a Pet</Text>
          <Text style={styles.adoptSubtitle}>
            Give a forever home!
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Featured Products</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {products.slice(0, 6).map((item) => (
            <View key={item.id} style={styles.featuredCard}>
              <Image source={{ uri: item.img }} style={styles.image} />

              <TouchableOpacity onPress={() => console.log(`${item.name} pressed`)}>
                <Text style={styles.itemText}>{item.name}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cartButton}
                onPress={() => handleAddToCart(item.name)}
              >
                <Text style={styles.cartButtonText}>Add to 🛒</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.sectionTitle}>Products You May Like</Text>

        <View style={styles.gridContainer}>
          {products.slice(6, 13).map((item) => (
            <View key={item.id} style={styles.gridCard}>
              <Image source={{ uri: item.img }} style={styles.gridImage} />

              <TouchableOpacity onPress={() => console.log(item.name)}>
                <Text style={styles.itemText}>{item.name}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.cartButton}
                onPress={() => handleAddToCart(item.name)}
              >
                <Text style={styles.cartButtonText}>Add to 🛒</Text>
              </TouchableOpacity>
            </View>

          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.cartFooterButton}>
          <TouchableOpacity>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>

          <TouchableOpacity>
            <Text style={styles.cartFooterText}>View Cart 🛒</Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#b6a6ca',
    padding: 10,
    margin: 15,
    borderRadius: 10,
  },
  icon: {
    fontSize: 28,
  },
  logo: {
    fontSize: 28,
    fontWeight: 'bold',    
    letterSpacing: 0,
  },
  scrollContent: {
    paddingHorizontal: 15,
  },
  adoptCard: {
    width: '100%',
    backgroundColor: '#d5cfe1',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
  },
  adoptTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  adoptSubtitle: {
    fontSize: 16,
    marginTop: 5,
    color: '#black',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginVertical: 10,
    color: '#black',
  },
  featuredCard: {
    width: 110,
    backgroundColor: '#white',
    borderRadius: 5,
    padding: 12,
    marginRight: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 }, 
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 0,
    marginBottom: 6,
  },
  itemText: {
    fontSize: 14,
    color: '#444',
    fontWeight: '500',
    height: 20,
  },
  cartButton: {
    backgroundColor: '#e1dee9',
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    marginTop: 8,
  },
  cartButtonText: { color: 'black', fontWeight: '600', fontSize: 12 },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',   
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '32%',
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
  },
  gridImage: {
    width: '115%',
    height: 120,
    borderRadius: 8,
    marginBottom: 6,
  },
  searchBar: {
    width: '40%',
    backgroundColor: 'white',
    paddingHorizontal: 10,
    borderRadius: 50,
    height: 35,
    marginLeft: 40,
  },
  footer: {
    width: '100%',
    padding: 2,
    paddingHorizontal: 0,
    backgroundColor: 'white',
  },
  cartFooterButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: '#d5cfe1',
    padding: 18,
    paddingHorizontal: 30,
    borderRadius: 0,
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cartFooterText: {
    color: 'black',
    fontWeight: '600',
    fontSize: 16,
  },
  menuIcon: {
    fontSize: 25,
    fontWeight: '700',
    color: 'black',
  },
});