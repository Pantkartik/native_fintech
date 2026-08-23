import { useUser } from '@clerk/expo'
import { View, Text, StyleSheet } from 'react-native'
import SignOutButton from '@/components/SignOutButton'

export default function HomeScreen() {
  const { user } = useUser()

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome back,</Text>
        <Text style={styles.email}>
          {user?.primaryEmailAddress?.emailAddress || user?.fullName || 'User'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Total Balance</Text>
        <Text style={styles.balance}>$12,450.00</Text>
        <Text style={styles.cardSubtitle}>+4.2% from last month</Text>
      </View>

      <View style={styles.footer}>
        <SignOutButton />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 20,
  },
  greeting: {
    fontSize: 18,
    color: '#6C757D',
  },
  email: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#212529',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 14,
    color: '#6C757D',
    fontWeight: '500',
  },
  balance: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#0D6EFD',
    marginVertical: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#198754',
  },
  footer: {
    marginBottom: 20,
  },
})
