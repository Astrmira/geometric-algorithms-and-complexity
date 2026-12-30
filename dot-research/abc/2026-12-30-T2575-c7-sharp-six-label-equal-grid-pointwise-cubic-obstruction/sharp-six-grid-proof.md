# Sharp threshold: six labels are necessary and sufficient for an equal-grid obstruction

The exhaustive exact-certificate regeneration in `small-grid-proof.md` shows that every order-three Davenport–Schinzel word using at most five labels is realizable as strict cubic sampled winners at equally spaced sample times (one label is immediate). We improve the earlier eight-label obstruction to six. Therefore the smallest alphabet with an unrealizable equally spaced sampled DS3 word has exactly six labels.

The word is
\[
 {\tt ABCADACEBFBFECDE},
\]
with all 16 sample times \(0,1,\ldots,15\). Its 15 compressed pair projections are
\[
 ABAB,ACAC,ADAD,AE,AF,\qquad
 BCBC,BDBD,BEBE,BFBF,\qquad
 CDCD,CECE,CFC,\qquad DEDE,DFD,EFE.
\]
All have at most four runs; adjacent labels differ.

Retain only the following chosen positions of its five original labels, even though there are additional occurrences of \(B\):
\[
 T=(0,1,2,3,4,5,6,7,8,12,13,14,15).
\]
They spell \(W={\tt ABCADACEBECDE}\). The following table gives a new positive moment-flow certificate, independent of the earlier irregular-time bank.
| Time | Winner | Rival | Weight |
|---:|:---:|:---:|---:|
| 0 | A | B | 22208780 |
| 1 | B | A | 32906280 |
| 2 | C | A | 90462680 |
| 3 | A | C | 147500920 |
| 3 | A | D | 99237000 |
| 4 | D | A | 201506580 |
| 5 | A | D | 55928840 |
| 6 | C | B | 23200100 |
| 6 | C | D | 56011725 |
| 7 | E | B | 24667896 |
| 8 | B | E | 41769090 |
| 12 | E | B | 4598594 |
| 12 | E | C | 75917380 |
| 13 | C | E | 55098120 |
| 14 | D | C | 1354325 |
| 14 | D | E | 36311220 |
| 15 | E | D | 27994560 |

For every label \(K\in\{A,B,C,D,E\}\) and each \(d=0,1,2,3\) the exact outgoing-minus-incoming weighted sum of \(t^d\) is zero. Hence the positive weighted sum of the alleged 17 strict winner-minus-rival differences would identically vanish, contradiction. The sum of weights is \(996674090\).

The sixth label \(F\), the additional occurrence of \(B\), and their comparison constraints are not needed in the certificate. Thus allowing hidden envelope switches still cannot restore realizability. An arbitrary increasing affine transformation of time preserves the statement.

This proves the sharp minimum label count **for equal-grid prescribed samples**, using the finite exhaustive lower control and the explicit six-label counterexample. No minimal word length or free-time-unrealizability claim is made. The full word-length enumeration for six labels with length at least 19 was positive; the counterexample has length only 16, so there is no contradiction.
