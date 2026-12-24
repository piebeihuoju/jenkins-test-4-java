import { test } from 'node:test'
import assert from 'node:assert/strict'
import { stats } from './src/stats.js'
test('emptyBundle',()=>assert.deepEqual(stats([]),{size:'0 B',shares:[]}))
test('totalSize',()=>assert.equal(stats([{size:1250},{size:750}]).size,'2 kB'))
test('percentages',()=>assert.deepEqual(stats([{size:6},{size:2}]).shares,[75,25]))
test('zeroBytes',()=>assert.deepEqual(stats([{size:0}]).shares,[0]))
