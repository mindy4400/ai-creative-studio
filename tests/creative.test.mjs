import test from "node:test";
import assert from "node:assert/strict";
import {planCreative} from "../lib/creative.mjs";
test("six scenes cover 30 seconds",()=>{const p=planCreative({topic:"Coffee universe"});assert.equal(p.mode,"mock");assert.equal(p.scenes.length,6);assert.equal(p.scenes[5].end,30);});
test("invalid topic",()=>assert.throws(()=>planCreative({topic:" "})));
test("invalid duration",()=>assert.throws(()=>planCreative({topic:"Coffee",duration:99})));
test("invalid ratio",()=>assert.throws(()=>planCreative({topic:"Coffee",ratio:"4:3"})));
