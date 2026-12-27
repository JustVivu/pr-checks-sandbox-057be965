import test from 'node:test'
import assert from 'node:assert/strict'
import { total } from '../src/example.mjs'

test('empty count', () => assert.equal(total(0, 0), 0))

test('other side is empty', () => assert.equal(total(4, 0), 4))
