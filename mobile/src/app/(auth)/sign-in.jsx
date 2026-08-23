import { useAuth, useSignIn } from '@clerk/expo'
import { Link, useRouter } from 'expo-router'
import { useState } from 'react'
import { Button, StyleSheet, Text, TextInput, View } from 'react-native'

export default function SignInScreen() {
  const { isLoaded, isSignedIn } = useAuth()
  const { signIn } = useSignIn()
  const router = useRouter()

  const [emailAddress, setEmailAddress] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [error, setError] = useState('')

  const handleSignIn = async () => {
    setError('')
    const { error: signInError } = await signIn.password({
      identifier: emailAddress,
      password,
    })

    if (signInError) {
      setError(signInError.message || 'Failed to sign in. Please check your credentials.')
      return
    }

    if (signIn.status === 'complete') {
      const { error: finalizeError } = await signIn.finalize()
      if (finalizeError) {
        setError(finalizeError.message || 'Failed to finalize sign in.')
        return
      }
      router.replace('/')
    } else if (signIn.status === 'needs_second_factor') {
      const { error: sendError } = await signIn.verifications.sendEmailCode()
      if (sendError) {
        setError(sendError.message || 'Failed to send verification code.')
        return
      }
      setIsVerifying(true)
    } else {
      const { error: finalizeError } = await signIn.finalize()
      if (finalizeError) {
        setError(finalizeError.message || 'Failed to finalize sign in.')
        return
      }
      router.replace('/')
    }
  }

  const handleVerify = async () => {
    setError('')
    const { error: verifyError } = await signIn.verifications.verifyEmailCode({ code })
    if (verifyError) {
      setError(verifyError.message || 'Invalid verification code.')
      return
    }

    const { error: finalizeError } = await signIn.finalize()
    if (finalizeError) {
      setError(finalizeError.message || 'Failed to finalize sign in.')
      return
    }
    router.replace('/')
  }

  if (!isLoaded) {
    return null
  }

  if (isSignedIn) {
    return (
      <View style={styles.container}>
        <Text>You're signed in</Text>
      </View>
    )
  }

  if (isVerifying) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Verify Code</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <TextInput
          style={styles.input}
          value={code}
          placeholder="Enter your verification code"
          onChangeText={setCode}
          keyboardType="numeric"
        />
        <Button title="Verify" onPress={handleVerify} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign in</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        onChangeText={setEmailAddress}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        value={password}
        placeholder="Enter password"
        secureTextEntry={true}
        onChangeText={setPassword}
      />
      <Button title="Sign in" onPress={handleSignIn} />

      <View style={styles.footer}>
        <Text>Don't have an account? </Text>
        <Link href="/sign-up" style={styles.link}>
          Sign up
        </Link>
      </View>

      {/* Required for auth flows on Expo web. Clerk skips the browser CAPTCHA on iOS and Android */}
      <View nativeID="clerk-captcha" />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  error: {
    color: 'red',
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  link: {
    color: '#007AFF',
    fontWeight: '600',
  },
})
