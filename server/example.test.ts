import test from 'node:test'
import assert from 'node:assert/strict'
import { total } from '../src/example.mjs'

test('small counts', () => assert.equal(total(2, 3), 5))

test('one item', () => assert.equal(total(1, 0), 1))
