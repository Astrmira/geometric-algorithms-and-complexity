# C4 — One circular stock realizes the sharp all-cardinality trace palette profile

This refines the exact circle orientation classification of the companion packet `c4_circle_full_trace_angular_palette` (theorem SHA 08d75f6c0a53cc495792c7b4df7f89586264a81b57f4909e249965c516201d18). Here a palette must realize all traces with exactly k labels on the fixed N-point stock, not merely a predetermined list, and an ellipse can choose its center and radius freely. For every N the following worst-case asymptotic bounds hold uniformly in k:
```
k in {0,1,N−1,N}:  one shape suffices;
2 ≤ k ≤ N−2:       Θ(N (k−1)(N−k−1)).
```
The worst lower can be realized simultaneously for every k on ONE physical stock of N distinct points on a circle. Every stated result holds for both arbitrary SPD shape palettes and palettes restricted to any single prescribed nonround axis ratio κ>1. The lower bank for each k can even be placed in an arbitrarily short prescribed positive major-axis arc (if large k require complement, use the opposite stock rotation or permit its opposite arc; the simultaneous full-circle assertion is as stated). The full-trace quartic lower is also achieved on this same stock. Distinct circular points are automatically in planar affine general position.

## 1. Upper and exact orientation rule used

For 1≤k≤N−1 there are N one-run k-traces, all achievable in any one SPD shape. There are
N (k−1)(N−k−1)/2
two-run k-traces: choose first selected run start (N choices), its positive length (k−1 choices), then first excluded run positive length (N−k−1 choices). The second lengths are determined. Each set is represented twice by choosing either selected run as first. Three runs impossible. Thus at most one plus this number of shapes suffice for k-trace retention. For k=0,N the sole trace is feasible in any one shape.

The companion proof gives a precise restriction for a two-run trace: if its four switch gaps I_j are consecutive lifts of four open angular intervals beginning with miss-to-hit, then feasible major-axis directions are exactly
```
φ ≡ (α_1+α_2+α_3+α_4)/4−π/2 (mod π),   α_j ∈ I_j.
```
This holds for every nonround axis ratio and no round shape works. The proof is by factoring the degree-2 circle score into four half-angle sine factors: product sign is exact, its second harmonic determines the direction, and fixed ratio only fixes a positive leading amplitude. Thus putting four switch gaps in different tightly clustered sets forces the chosen shape's direction into a small angular neighborhood of their center sum divided by four. Complement traces have major direction shifted by π/2.

## 2. Single stock construction

Let m=floor(N/4). For asymptotic proof take m≥6 (finitely many smaller cases can be absorbed in the absolute constant using palette size≥1). Choose m tiny, distinct, ordered core angular positions θ_0,…,θ_{m−1} in a fixed short arc such that all four-distinct-index sums and all two-distinct-index doubled sums are distinct within their respective classes. We can in fact make the two classes jointly distinct as well. Binary separated angles have this property: four distinct powers of two give four bits whereas doubled sums of two distinct powers give two bits; arbitrarily small rational half-angle perturbation preserves the finite strict separations. The exact replay uses θ_i=4 arctan(2^i/M) with M=2^{2m+J}, where the arctangent errors are smaller than the minimum binary step. Put four stock labels extremely close about each core, in order. The three internal stock gaps of each cluster lie within a common small angular window about the core. Place any remaining N−4m labels outside the cluster span, in a larger available gap. None of our small switch gaps is changed.

Choose the common cluster width sufficiently small that every possible four-switch angle-sum neighborhood of different center tuples in each bank is disjoint. Since the root angle departures from their cluster centers are uniformly small, this is possible with the finite strict separations above. Both positive banks and their complements then have disjoint direction caps internally and across the two antipodal doubled-direction arc regions. All labels strictly lie on one circle and are physically distinct. Root choices in any of our stated switch gaps are certified feasible by the exact orientation rule, for every fixed κ>1.

## 3. Uniform lower for k between 4 and N/2

Choose four distinct clusters i<j<l<t (indices 0,…,m−1). In each chosen cluster place the transition in its internal gap after the b-th cluster label, with b∈{1,2,3}. The trace includes the two runs from first to second and third to fourth transitions. As its starts and stops are between finite labels, the exact selected cardinality is
```
4K+(b_j−b_i)+(b_t−b_l),   K=(j−i)+(t−l).
```
Every integer deviation between −4 and 4 is possible by the four gap offsets, chosen uniformly for all quartets at that target k.

For 4≤k≤floor(N/2), choose K=max(2,floor((k+2)/4)). Then |k−4K|≤4. For m≥6, K≤m−2, K−1=Ω(k), and m−K=Ω(m), with absolute constants independent of k,N. Choose a fixed allowable offset quadruple realizing the required deviation. Now consider all increasing quartet indices with (j−i)+(t−l)=K. There are exactly
(K−1) binom(m−K,2)
such choices: the positive two run separations sum to K in K−1 ways; writing c=l−j≥1 and i≥0, i+c≤m−1−K gives binom(m−K,2) possibilities. This is Ω(k N²). The two-run traces are distinct by their four switch gaps, all have exact cardinality k, and all their feasible orientation arcs are pairwise disjoint by Section 2. Hence each of those traces requires its own shape. Additional labels outside the cluster span do not belong to any designated positive trace. The same stock with complement requests gives exactly the same lower for cardinalities N−k.

For k near one-half, the stated count is still Ω(N³). For k≥4≤N/2, kN² is comparable to N(k−1)(N−k−1). This proves the required uniform order on this interval and its complement.

## 4. Small cardinalities 2 and 3, same stock

Select two distinct clusters i<j. Use two internal gaps in each. For k=2 select the single label at position 2 of each cluster by its adjacent internal gaps; for k=3 select position 2 in the first and positions 2,3 in the second. These are genuine two-run traces with four distinct switch gaps and exact sizes 2 or 3. All their direction neighborhoods are separated by the distinct center sums 2θ_i+2θ_j, so each bank requires binom(m,2)=Ω(N²) shapes. This is the correct uniform order for these two k, and their complements use the same stock and argument. No labels need be added or perturbed between the different k values.

Choosing all four-index quartets without a cardinality restriction, with any fixed internal offset quadruple, gives binom(m,4)=Ω(N⁴) mutually disjoint feasible directions for the full repertoire, in accordance with the companion theorem.

## 5. Independent exact replay

Run `python3 replay.py` (standard library Fraction). Three actual circular stocks of sizes 24,37,50 use the same labels for every k and its complement. Every designated true ellipsoid is reconstructed from the actual four root factors at the prescribed fixed ratio, its SPD eigenvalue ratio and positive squared radius checked, and every actual label score verified against both product and completing-square identities. The exact four gap endpoint angular directions all lie within the corresponding disjoint rational cap. The reported proof controls include 4,416 true ellipse witnesses, 204,420 score identities, 2,208 distinct requested lower-bank angle caps, 35,328 root-gap endpoint controls and 29,394 GP physical triples. Each threshold's precise verified lower-bank cardinality is in replay.txt. The replay checks all these threshold banks, not only a chosen extremal k.

This is a sharp full trace retention palette profile on circular stocks; it does not assert a full-ellipsoid arbitrary-stock k-trace palette upper, and is not the minimum number of points for a heavy range transversal.
