import {test} from 'node:test';
import assert from 'node:assert/strict';
import {isPrototypeEmail,isPrototypeLogin} from '../lib/prototype.mjs';
test('prototype access requires the exact public pair',()=>{assert.equal(isPrototypeLogin('abc123@gmail.com','abc_123'),true);assert.equal(isPrototypeLogin('abc123@gmail.com','wrong'),false);assert.equal(isPrototypeLogin('other@gmail.com','abc_123'),false);assert.equal(isPrototypeEmail(' ABC123@gmail.com '),true);});
