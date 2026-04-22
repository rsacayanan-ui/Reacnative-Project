import React from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const featuredItems = [
  {
    name: 'Truffle Mushroom Pasta',
    description: 'Creamy garlic sauce, parmesan, and fresh herbs.',
    image: require('../assets/images/featured-pasta.jpg'),
  },
  {
    name: 'Grilled Salmon Bowl',
    description: 'Lemon butter salmon with vegetables and rice pilaf.',
    image: require('../assets/images/featured-salmon.jpg'),
  },
  {
    name: 'Caramel Latte Cheesecake',
    description: 'Silky cheesecake topped with espresso caramel drizzle.',
    image: require('../assets/images/featured-cheesecake.jpg'),
  },
];

export default function HomeScreen() {
  const handleReservePress = () => {
    Alert.alert('Reservation request sent', 'Our team will contact you shortly to confirm your table.');
  };

  const handleMenuPress = () => {
    Alert.alert('Featured Menu', 'Today we recommend Truffle Pasta and Grilled Salmon.');
  };

  const handleContactPress = () => {
    Alert.alert('Contact Us', 'Call us at +63 956 381 4565 for inquiries and reservations.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        <Text style={styles.restaurantName}>Casa Rheneil Bistro</Text>
        <Text style={styles.tagline}>Modern Comfort Food and Artisan Drinks</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Opening Hours</Text>
        <View style={styles.row}>
          <Text style={styles.dayText}>Monday - Friday</Text>
          <Text style={styles.timeText}>10:00 AM - 10:00 PM</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.dayText}>Saturday - Sunday</Text>
          <Text style={styles.timeText}>9:00 AM - 11:00 PM</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Search Menu</Text>
        <TextInput
          placeholder="Search dishes, desserts, or drinks"
          placeholderTextColor="#8A8A8A"
          style={styles.searchInput}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Menu Items</Text>
        {featuredItems.map((item) => (
          <View key={item.name} style={styles.menuItemCard}>
            <Image source={item.image} style={styles.menuItemImage} resizeMode="cover" />
            <Text style={styles.menuItemName}>{item.name}</Text>
            <Text style={styles.menuItemDescription}>{item.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleReservePress}>
          <Text style={styles.primaryButtonText}>Reserve Table</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleMenuPress}>
          <Text style={styles.secondaryButtonText}>View Full Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleContactPress}>
          <Text style={styles.secondaryButtonText}>Contact Us</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact and Location</Text>
        <Text style={styles.infoText}>Phone: +63 956 381 4565</Text>
        <Text style={styles.infoText}>Email: hello@casarheneilbistro.com</Text>
        <Text style={styles.infoText}>Address: P-2 Tumanday, Brgy Rizal, Surigao City</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    paddingHorizontal: 18,
    backgroundColor: '#F8F4EE',
    gap: 16,
  },
  headerCard: {
    backgroundColor: '#7638e9',
    borderRadius: 16,
    paddingVertical: 24,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 30,
    fontWeight: '700',
    color: '#FFF6EA',
    textAlign: 'center',
    marginBottom: 6,
  },
  tagline: {
    fontSize: 14,
    color: '#F4D8AE',
    textAlign: 'center',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    gap: 10,
    shadowColor: '#ff0000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2F2A25',
    marginBottom: 2,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayText: {
    fontSize: 15,
    color: '#4E4A45',
  },
  timeText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2F2A25',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#DDD3C4',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#2F2A25',
    backgroundColor: '#FFFDF8',
  },
  menuItemCard: {
    backgroundColor: '#FFF8EC',
    borderRadius: 10,
    padding: 12,
    overflow: 'hidden',
  },
  menuItemImage: {
    width: '100%',
    height: 170,
    borderRadius: 10,
    marginBottom: 10,
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#3D2C2E',
    marginBottom: 4,
  },
  menuItemDescription: {
    fontSize: 14,
    color: '#6B6258',
    lineHeight: 20,
  },
  buttonRow: {
    gap: 10,
  },
  primaryButton: {
    backgroundColor: '#d32a79',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  secondaryButton: {
    backgroundColor: '#EFE4D2',
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#8b0ec5',
    fontSize: 15,
    fontWeight: '600',
  },
  infoText: {
    fontSize: 15,
    color: '#4E4A45',
    lineHeight: 22,
  },
});
