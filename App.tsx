import { useState, useRef } from 'react'
import { StyleSheet, Text, View, Animated, TouchableOpacity } from 'react-native'

export default function App() {
  const [result, setResult] = useState('')
  const [current, setCurrent] = useState('')
  const colorAnim = useRef(new Animated.Value(0)).current

  const handleButtonPress = (value: string) => {
    if (value == '=') {
      calculateResult()
    } else if (value == 'AC') {
      setResult('')
      setCurrent('')
    } else if (value == '<-') {
      setCurrent(current.slice(0, -1))
    } else {
      setCurrent(current + value)
    }
  }

  const calculateResult = () => {
    try {
      const math = current
      .replace('X', '*')
      .replace('^', '**')
      .replace(',', '.')
      .replace('%', '/100')
      setResult(eval(math))
    } catch (e) {
      setResult('Error')
    }
  }

  const animateAc = () => {
		Animated.sequence([
			Animated.timing(colorAnim, {
				toValue: 1,
				duration: 200,
				useNativeDriver: false
			}),
			Animated.timing(colorAnim, {
				toValue: 0,
				duration: 200,
				useNativeDriver: false
			})
		]).start()
	}

  const renderButton = (value: string) => {
    const scale = useRef(new Animated.Value(1)).current
    const specialBtn = [ '^', '%', '/', 'X', '-', '+' ].includes(value)

    const animateBtn = () => {
    Animated.sequence([
      Animated.timing(scale, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true
      }),
      Animated.timing(scale, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: true
      })
    ]).start()
  }

    return (
    <TouchableOpacity style={[styles.button, specialBtn && styles.special, { transform: [{ scale: scale.interpolate({
      inputRange: [0.95, 1],
      outputRange: [1, 0.95]
    }) }] }]} onPress={() => {handleButtonPress(value), animateBtn()}}>
      <Text style={styles.buttonText}>{value}</Text>
    </TouchableOpacity>
    )
  }

  return (
    <View style={styles.container}>
      <View style={styles.resultContainer}>
        <Text style={styles.resultText}>{result}</Text>
        <Text style={styles.currentText}>{current}</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.AC} onPress={() => {handleButtonPress('AC'), animateAc()}}>
            <Animated.Text style={[styles.buttonText, { color: colorAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['white', 'red']
            }) }]}>AC</Animated.Text>
          </TouchableOpacity>
          {renderButton('^')}
          {renderButton('%')}
          {renderButton('/')}
        </View>
        <View style={styles.row}>
          {renderButton('7')}
          {renderButton('8')}
          {renderButton('9')}
          {renderButton('X')}
        </View>
        <View style={styles.row}>
          {renderButton('4')}
          {renderButton('5')}
          {renderButton('6')}
          {renderButton('-')}
        </View>
        <View style={styles.row}>
          {renderButton('1')}
          {renderButton('2')}
          {renderButton('3')}
          {renderButton('+')}
        </View>
        <View style={styles.row}>
          {renderButton('0')}
          {renderButton(',')}
          {renderButton('<-')}
          <TouchableOpacity style={styles.equal} onPress={() => handleButtonPress('=')}>
            <Text style={styles.buttonText}>=</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignContent: 'center',
    backgroundColor: 'gray',
  },
  resultContainer: {
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    backgroundColor: '#262323',
    padding: 20,
    height: '40%'
  },
  resultText: {
    fontSize: 45,
    color: 'white',
  },
  currentText: {
    fontSize: 26,
    color: 'white'
  },
  buttonsContainer: {
    backgroundColor: '#262323',
    padding: 10,
    height: '70%'
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 10,
  },
  button: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    backgroundColor: 'black',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'white'
  },
  buttonText: {
    fontSize: 30,
    color: 'white'
  },
  special: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    backgroundColor: '#b39f86',
    borderRadius: 10
  },
  AC: {
    flex: 1,
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    height: 80,
    backgroundColor: '#ad4c4c',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'white'
  },
  equal: {
    margin: 5,
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    height: 80,
    backgroundColor: '#62b357',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'white'
  }
});