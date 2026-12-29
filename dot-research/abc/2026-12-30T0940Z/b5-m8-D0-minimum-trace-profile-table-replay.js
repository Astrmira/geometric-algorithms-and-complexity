"use strict";
// Standalone exact profile arithmetic/filter; not a replay of the geometric proof.
const R=[
  {
    "m": 8,
    "r": 9,
    "D": 0,
    "b": 0,
    "X": 3,
    "a": 3,
    "q": 15,
    "c": 0,
    "H": 0,
    "pen": 0,
    "delta": 3,
    "h0": [
      0
    ],
    "faces": [
      {
        "ell": 6,
        "O": 2,
        "M": 1,
        "B": 0,
        "S": 1,
        "H": 0,
        "P": 0,
        "w": 1
      },
      {
        "ell": 8,
        "O": 4,
        "M": 0,
        "B": 0,
        "S": 0,
        "H": 0,
        "P": 0,
        "w": 4
      }
    ],
    "inputIndex": 41
  },
  {
    "m": 8,
    "r": 9,
    "D": 0,
    "b": 0,
    "X": 3,
    "a": 3,
    "q": 15,
    "c": 0,
    "H": 1,
    "pen": 0,
    "delta": 3,
    "h0": [
      1
    ],
    "faces": [
      {
        "ell": 6,
        "O": 3,
        "M": 0,
        "B": 0,
        "S": 0,
        "H": 1,
        "P": 0,
        "w": 3
      },
      {
        "ell": 8,
        "O": 3,
        "M": 1,
        "B": 0,
        "S": 1,
        "H": 0,
        "P": 0,
        "w": 2
      }
    ],
    "inputIndex": 43
  },
  {
    "m": 8,
    "r": 9,
    "D": 0,
    "b": 0,
    "X": 3,
    "a": 2,
    "q": 16,
    "c": 0,
    "H": 1,
    "pen": 0,
    "delta": 5,
    "h0": [
      1
    ],
    "faces": [
      {
        "ell": 6,
        "O": 3,
        "M": 0,
        "B": 0,
        "S": 0,
        "H": 1,
        "P": 0,
        "w": 3
      },
      {
        "ell": 8,
        "O": 4,
        "M": 0,
        "B": 0,
        "S": 0,
        "H": 0,
        "P": 0,
        "w": 4
      }
    ],
    "inputIndex": 44
  },
  {
    "m": 8,
    "r": 9,
    "D": 0,
    "b": 0,
    "X": 3,
    "a": 4,
    "q": 15,
    "c": 0,
    "H": 0,
    "pen": 0,
    "delta": 1,
    "h0": [
      0
    ],
    "faces": [
      {
        "ell": 10,
        "O": 4,
        "M": 1,
        "B": 0,
        "S": 1,
        "H": 0,
        "P": 0,
        "w": 3
      }
    ],
    "inputIndex": 47
  },
  {
    "m": 8,
    "r": 9,
    "D": 0,
    "b": 0,
    "X": 3,
    "a": 3,
    "q": 16,
    "c": 0,
    "H": 0,
    "pen": 0,
    "delta": 3,
    "h0": [
      0
    ],
    "faces": [
      {
        "ell": 10,
        "O": 5,
        "M": 0,
        "B": 0,
        "S": 0,
        "H": 0,
        "P": 0,
        "w": 5
      }
    ],
    "inputIndex": 48
  }
];
const dd={
  "41": "MS plus all-C8, min-trace proof Section 3",
  "43": "H plus three-old MS face, min-trace proof Section 2",
  "44": "H plus all-C8, min-trace proof Section 4"
};
const S=R.filter(x=>!Object.hasOwn(dd,x.inputIndex));
function ck(q,s){if(!q)throw Error(s)}
ck(R.map(x=>x.inputIndex).join()==="41,43,44,47,48","original table index set");
ck(R.every(x=>x.m===8&&x.D===0&&x.r===9&&x.X===3&&x.c===0),"D0 profile invariants");
ck(S.map(x=>x.inputIndex).join()==="47,48","exact remaining indices");
ck(S.every(x=>x.faces.length===1&&x.faces[0].ell===10),"sole decagon");
console.log(JSON.stringify({dropped:dd,survivors:S},null,2));
