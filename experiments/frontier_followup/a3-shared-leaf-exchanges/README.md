# A3: paid stars can share their tight leaves

For minimum-edge strict navigation in the Euclidean plane, a polynomial algorithm attains strictly less than 19899/12569 (about 1.583181). For any fixed ε>0, allowing a larger fixed exchange budget attains 68/43+ε (68/43 is about 1.581395). It improves [the prior dense-block/exchange result](../a3-dense-block-exchange-approximation/README.md) and does not prove a PTAS.

Use that proof's M forced edges, R optimum residual edges, residual local minimum r_v≤4, total excess Σ, deficit b, and true tight graph T with |E(T)|=R−5Σ+b. That proof identifies G≥Σ−2b genuine stars at good slack centers, with five tight neighbors and r_v=4 at the center; all five arms cover the center. Tight leaves' chosen arms are subsets of their optimum residual local covers. Keep its dense-block/matching branch unchanged, with savings ≥|E(T)|/a for any fixed a∈(4,9/2].

## Jointly compatible paid stars and bounded exchanges

Enumerate all eligible five-edge stars with local minimum four at their center, covering there. A family is admissible if centers are distinct and never leaves of another member, and at every leaf all forced arms together extend to a cardinality-r_v local residual cover. This is a polynomial check by exact enumeration for r_v≤4. A family of K stars saves at least 4K relative to the baseline M+2R−Σ: the centers pay one extra choice each, while the 5K distinct forced edges are counted at both ends and then only once in the undirected union. Other local choices can only help.

In particular the true good witness stars are jointly compatible, including when tight leaves are shared. Greedily increase an admissible family by replacing up to t choices by more choices; it suffices to enumerate increasing replacements with at most t+1 incoming stars, for fixed integer t≥3. A subset of an admissible replacement is admissible. Family cardinality strictly increases, making this polynomial.

For analysis, count literal vertex intersections between the final K chosen stars and G true stars. Each chosen star meets ≤24 true stars (six vertices, each used in ≤4 true stars). Any witness whose intersected choices are entirely removed is compatible with all remaining choices and can be inserted jointly with any other such witness. By insertion optimality every witness meets something, and 1→2 implies there is at most one private witness per choice. Let P be the number of choices with one private witness, L=K−P, and Q the number of witnesses with exactly two intersected choices. Total incidence I obeys
```
I≤24K,  I≥2G−P,  I≥3G−2P−Q.
```
Call choices with a private witness high, others low. 2→3 excludes a Q witness joining two high choices. A low choice can have at most one Q edge to any high choice in total: two to the same high give a 2→3 move; two to distinct highs give 3→4 using those highs' two private witnesses. Regard Q supports among low choices as an undirected multigraph, and mark each low choice having a high attachment.

Let j=floor((t−3)/2). Two distinct marked low vertices at path distance ℓ≤t−3 would allow removing the ℓ+1 low path and at most two high neighbors (≤t total), then adding the ℓ path witnesses, two attachment witnesses and one private witness per removed high. The addition exceeds removal by one. Therefore marked radius-j balls in the low graph are disjoint. In a component with at least j+1 vertices each such ball has at least j+1 vertices; hence its mark count is ≤its size/(j+1). A small component has at most one mark. If marked, remove the whole component and its high neighbor and apply exchange optimality; the number of internal low-low witnesses plus its attachment is then at most the number of low vertices. An unmarked small component is bounded directly by incidence, with ≤12 times its size. For any large component low incidence bounds internal witnesses plus attachments by 12 times its size plus half its number of marks. Thus
```
Q≤(12+1/[2(j+1)])L.
G≤min(25K/2−L/2, 26K/3+(10+1/[2(j+1)])L/3)
 ≤(12+1/[2(23(j+1)+1)])K.
```
So the star savings are at least (Σ−2b)/H_t with H_t=3+1/[8(23(j+1)+1)].

## Combining branches and exact separation

If R>0 use x=Σ/R, y=b/R, z=(Σ+best savings)/R. The companion dense-block bound and the new star bound give az≥1−(5−a)x+y and H_t z≥(H_t+1)x−2y. The predecessor's elimination gives z≥(H_t+1)/(5H_t+a), and the same forced-edge/potential-Delaunay count yields ratio strictly less than 6(2−z)/(7−z). For t=3 and a=17/4 this is 19899/12569; letting the fixed t grow and a decrease to 4 gives limit 68/43. The algorithm only needs finite choices for any prescribed ε, not an infinite template.

Replay python -B check.py | diff - CHECK.txt. For an exact 19-site integer instance only sites 0 and 10 are eligible centers, with 8 and 3 candidate stars after ruling out the other center as a leaf. No pair is vertex disjoint. The two legal chosen stars share leaves 7 and 8, where both arms fit their minimum size-two cover. In this local branch the compatible family therefore realizes savings eight rather than four; this is not an optimum-ratio example.
