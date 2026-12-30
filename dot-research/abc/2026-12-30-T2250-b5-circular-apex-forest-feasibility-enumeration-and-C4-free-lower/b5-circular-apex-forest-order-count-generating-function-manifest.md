# Native exact count control

Node.js standard library only. Native exit0, wall0.962s, user0.974s, sys0.094s. Source 2021 bytes SHA256 7b7c2c24f157d4a5e06163b5f3454c0a6b42280cd908574d7c71150a4e102fb1; proof 6815 bytes SHA256 021fb2dc13270ac3a499ca19c3b5d4d1ef9ad27be6062eb278b3d4700f47c460; JSON 284 bytes SHA256 c8626f0349135f254bde5a840024d01d65420f3f2fedb5b385c620a91bde2660.

Enumerate every labeled connected tree on 2..8 fixed ordered old roots via all Prüfer sequences, and independently apply the leaf-interval criterion. Count the spine gap distributions by a separate BigInt dynamic program tracking both declared endpoint degrees (empty gaps counted once, positive internal gaps assigned to their unique owner, exterior fixed owners). Check coefficients through m=45 against the recurrence and ordered-component convolution. These controls complement the full forest/actual embedding replay through six old forest roots; the closed generating functions follow analytically from the unique spine-gap decomposition, not fitted recurrence.

{
  "pruferTrees": 280392,
  "connectedAdmissible": 407,
  "dpGapTransitions": 682877,
  "coefficientChecks": 43,
  "forestChecks": 45,
  "treeCounts": [
    1,
    1,
    3,
    7,
    17,
    41,
    99,
    239
  ],
  "c45": "34761632124320657",
  "f45": "656513934789074155254"
}
