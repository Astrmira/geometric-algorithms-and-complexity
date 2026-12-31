# Isolated rank-five sign switch: Grassmann–Plücker necessary filter and physically exact triple controls

## Statement and range

For an ordered set of n distinct physical points p_i in R^3, write Y_i=(p_i,1,||p_i||²) and append Y_n=(0,0,0,0,1). Assume all five-row determinants are nonzero. A strict ordinary ball trace T is precisely a feasible score Y_i w>0 on T, <0 off T, and Y_n w<0. The last inequality is essential: it fixes the coefficient of squared norm to be negative, so that an inside-positive score with at least one selected site is an ordinary positive-radius Euclidean ball, not its exterior or a halfspace.

Let χ be the alternating determinant sign. If a second physical stock of the same label set differs in just one five-row sign, on basis B, then for each distinct i,j in B, A=B\{i,j}, the sign products χ(A,i,k)χ(A,j,k) must be independent of k outside B. Here A is ordered increasingly and i,j,k are appended; the product ignores simultaneous ordering reversal and hence is unambiguous. This gives a direct necessary single-switch filter, including the appended pole. It is equivalent to retaining all three-term Grassmann–Plücker sign relations for this isolated change. It is NOT asserted sufficient for oriented matroid realizability, genuine spherical lifting, or any continuous physical path.

## Proof

For two outside labels k,l the real rank-five determinant relation is
D(A,i,j)D(A,k,l) - D(A,i,k)D(A,j,l) + D(A,i,l)D(A,j,k)=0.
All terms are nonzero. If the two outside product signs differ, then the last two displayed terms have the same sign. Thus their first term must have the opposite sign. Flipping only B makes all three terms have the same sign, a contradiction. Conversely, if all these product signs agree, the last two terms have opposite signs, so changing the sign of the first cannot violate this particular nonzero sign relation. Every three-term relation containing the changed basis can be reordered to the displayed placement, so these checks exhaust the sign-level three-term restrictions. Numerical determinant values are not held fixed and no sufficiency for a physical realization follows.

## Exact trace predictions conditional on a real switched stock

For uniform (rank-five general-position) Y, each full-dimensional strict prescribed signed score cone has a pointed closure, since all rows span R^5. Its extreme rays have exactly four zero rows among the Y rows: a ray needs at least four independent active rows, and five zero rows would force zero. If a four-row kernel vector has all remaining row scores with the desired signs (including negative pole when it is not zero), perturb it infinitesimally to make the four zero scores have their desired signs. The rank of the four rows is four, so a vector realizing all four independently prescribed signs exists; all initially strict signs remain strict. Hence a three-element subset is a physical ball trace iff there is a compatible oriented four-row score ray with all its required nonzero signs. Signs along a ray are exactly signed ordered five-row determinants. This identifies the three-trace catalogue of any **actual** stock with given rank-five signs. It also defines an abstract ray prediction for any sign table.

The independent second oracle is Gordan's strict alternative: if no strict score exists, there is a nonzero nonnegative dependence of signed rows. Support-minimize the dependence; its signed dependence is a circuit. Under uniform rank-five, every circuit has six rows, with signs determined by its alternating five-row cofactors. Conversely any signs-compatible circuit precludes the score. Thus the circuit non-obstruction catalogue must agree with the ray prediction on physical stocks. These are distinct combinatorial tests. An abstract sign table passing all these tests remains not a physical witness.

Both exact geometric implementations also independently verify the original stocks and literal physical switched controls. The physical ray oracle constructs rational score witnesses by summing compatible extreme rays so that all rows become strict and then checks each actual squared distance to a rational sphere. The circuit oracle recomputes minimal signed row dependences directly, not from the abstract prediction. A safe five means a five-element label set containing no strict three-ball trace.

## Exhaustive finite results

Three actual integer coordinate stocks in banks.json, plus literal physical one-switch stocks in physical.json. Their all-basis filters and actual trace consequences:

| stock | n | actual triples | actual safe fives | rank-five bases | allowed | rejected | min predicted safe fives |
|---|---:|---:|---:|---:|---:|---:|---:|
| main7 |16|208|7|6188|192|5996|7|
| alternative16 |16|210|13|6188|167|6021|13|
| near15 |15|178|1|4368|164|4204|1|

One explicit failed nonzero three-term sign relation is saved for **every** forbidden basis, not just solver verdict. Total 16,221 rejected bases; respectively 50,713, 49,241 and 36,427 product comparisons in the short-circuit filter. All 523 allowed abstract switch tables give identical ray and circuit predictions. At each stock no actual isolated one-sign switch can lower the number of safe fives; this is a limited sign-neighborhood exclusion, not a claim that all allowed tables are realizable.

Three literal independent physical switched endpoint controls have exactly one changed rank-five sign: basis masks 71752, 75796, 38945 respectively. Actual ray and actual signed-circuit true catalogues give (208 triples,7 safe fives), (210,13), and (178,1). The exact score-to-distance checks and circuit tests independently agree with the abstract predictions.

## Replay

Run python verify.py using Python standard library only. It produces replay.json (generated, large, SHA and byte size pinned in manifest). It checks all rank-five determinants, each rejected relation, all allowed two-oracle predictions, actual GP of each literal endpoint, and full two-oracle actual catalogues. No solving software is invoked. The proof only eliminates isolated sign switches from these three literal stocks; multiple changes or general nongeneric paths are outside scope. In particular unrestricted H(16,3) is not closed; no physical zero-safe-five stock has been found.
