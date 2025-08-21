'use client'

import React from 'react';
import { useTest } from '../context/TestContext';

export function TestComponent() {
  const { count, increment, testValue } = useTest();

  return (
    <div>
      <h1>Test Component</h1>
      <p>Count: {count}</p>
      <p>Test Value: {testValue}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
}