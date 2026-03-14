'use client';

import { useState, useEffect, useRef } from 'react'

export function useTypingAnimation(text: string, speed: number = 20) {
  const [displayedText, setDisplayedText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const indexRef = useRef(0)
  const textRef = useRef(text)

  useEffect(() => {
    // Reset when text changes
    if (text !== textRef.current) {
      textRef.current = text
      indexRef.current = 0
      setDisplayedText('')
    }

    if (!text) return

    setIsTyping(true)
    const interval = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1))
        indexRef.current++
      } else {
        setIsTyping(false)
        clearInterval(interval)
      }
    }, speed)

    return () => clearInterval(interval)
  }, [text, speed])

  return { displayedText, isTyping, isComplete: displayedText === text }
}
