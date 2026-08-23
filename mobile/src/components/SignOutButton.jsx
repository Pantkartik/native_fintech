import { useClerk } from '@clerk/expo'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'

export default function SignOutButton({ style, textStyle }) {
  const { signOut } = useClerk()

  const handleSignOut = async () => {
    try {
      await signOut()
    } catch (err) {
      console.error('Error signing out:', err)
    }
  }

  return (
    <TouchableOpacity
      style={[styles.button, style]}
      onPress={handleSignOut}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, textStyle]}>Sign Out</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FF3B30',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
})
