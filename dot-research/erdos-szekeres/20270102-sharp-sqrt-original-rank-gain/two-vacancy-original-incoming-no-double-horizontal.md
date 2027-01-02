# Two positive vacancies: V2 tail rigidity and at most one unit of any firstheight gain

Strengthening of multiple-vacancy-transport-interval-volume-and-rank-causality.md for actual original I_N->I_P incoming transport with d2=2. The claim is about the full original gauge, not merely the outgoing-versus-dual rank map.

Keep the actual original signed sector with cup length <=2 edges and N={c<=b}. Both I_N and I_P on N occupy the same triangular incoming ideal lattice except exactly two types. Their monotone strict transport has at most two increasing paths, each ending at a distinct old vacancy. By the interval-volume theorem each strict arrow adds at most two cells. The only possible mixed two-cell arrow is (i,i)->(i+1,i+1). A pure V arrow followed on the same path by a pure H arrow is impossible, even with multiple cells, by preservation of actual incomingcup2 on the edge between their source labels.

**Theorem.** Every original firstheight gain is at most one. Consequently possible individual arrows are only H1, V1, V2, or a consecutive mixed diagonal jump (1,1). In particular H2 cannot occur. Moreover once an actual V2-changing label occurs, every strictly later changing label has pure vertical arrow.

## 1. Propagating an actual V2 jump

Suppose an actual source p has old ideal P=(i,j) and new ideal Q=(i,j+2). Its strict intermediate type is Z=(i,j+1).

If Z is old-occupied by z, it lies on the other strict path: it cannot be fixed or on the P->Q path, by the earlier volume proof. Old nested order gives p<z and the actual edge p->z has prescribed incoming cup rank two in N (the old ideal difference lies solely in the second column). This witness persists in P. Its rank cell must be present in the incoming ideal of z but absent from the incoming ideal of p. Since the latter's secondheight is j+2, the new secondheight of z is strictly greater than j+2.

The old secondheight at z is j+1, and the two-vacancy jump size is at most two cells. Thus its actual arrow is necessarily the **parallel V2**

    (i,j+1) -> (i,j+3).

There is no other possible increase by at most two cells. If (i,j+3) is outside the lattice, the assumption that Z was old-occupied was impossible.

If Q=(i,j+2) is old-occupied, then its label q is the next arrow source of the first path, and Q is the strict intermediate of the just-proved V2 at z. Apply the same argument to the actual edge z->q: old second-column-only difference gives incomingcup2, and its surviving witness forces q to jump V2 to (i,j+4). Inductively the two paths alternate V2 jumps along this fixed firstheight i, as long as each successive intermediate is an actual old label.

## 2. Termination and all later arrows

The alternating induction cannot continue indefinitely in the finite lattice. A V2 jump with missing old intermediate Y=(i,k+1) from (i,k) to (i,k+2) necessarily encounters one of the two old terminal vacancies. This is the endpoint of the other path if that path has an incoming arrow to Y; if not, it is simply an unused old vacancy. In either case no strict arrow continues beyond old Y on that other path.

The current path may end at its jump target or continue. If it continues, every subsequent arrow on it must be a one-cell cover: any jump over an intermediate would, by the interval-volume charging proof, require an old terminal vacancy distinct from its own and at least as high as that intermediate (or escaping that jump's target lower ideal). The only other old vacancy is Y, strictly below the current path's already reached type (i,k+2). Such a lower hole cannot serve any later increasing intermediate or its path. Hence no later double jump is possible.

The continuing path's last known arrow is vertical. A following pure H arrow is prohibited by persistence of incomingcup2, and the new arrows are all covers. Inductively the entire remaining path is pure V.

We must also check the assertion about actual order of labels, not just suffixes of type paths. All labels on the initial V2's own path before p have old types strictly below P and so precede p. If Z was initially old-occupied, every label on the other path before z has new type <=Z<Q, hence precedes p by the original actual incoming nested order. All path labels after these prefixes have just been shown to alternate V2 and then continue pure V. If Z was absent from the beginning, every label on a possible second path ending Z likewise has new type <=Z<Q and precedes p. There can be no third path. Fixed labels are irrelevant. This proves every changing label strictly after p is a pure vertical change.

## 3. Excluding H2 by the actual causal prefix argument

Suppose some label w had firstheight gain at least two. The two-cell jump bound would force a pure H2 at w. By the geometric prefix-replacement causality theorem, there must exist a preceding-or-self label u with secondheight gain at least two. It cannot be w itself (the two-cell bound would fail). Thus u<w. Its arrow is necessarily V2. But §§1-2 prove that every changing label later than an actual V2 source is pure vertical, contradicting the H2 at w.

Hence firstheight gain is at most one, proving the claimed individual arrow classification.

## 4. Additional exact coupling of mixed consecutive diagonal jumps

If a mixed arrow (i,i)->(i+1,i+1) occurs and its unique intermediate Z=(i+1,i) is old-occupied, it must lie on the other strict path with G(Z) not <=(i+1,i+1). The newly established arrow classification leaves only H1 from this Z to (i+2,i): V1 would land at the first arrow's actual target, violating injection; V2 is outside the triangular lattice; mixed is impossible off the diagonal; H2 is impossible by §3. Thus an actual present intermediate forces precisely that separate pure H1 arrow. If the intermediate is old-absent, it is one of the two old vacancies and no actual companion label exists.

This theorem is a genuine extension beyond the one-positive-hole pure-vertical result. The earlier exact six-point counterexample shows firstheight gain one is possible at two positive holes via the diagonal (1,1)->(2,2) mixed jump. No assertion is made that every sequence of the four allowed arrow types is realizable, or that this completes the full two-hole sector counting problem.