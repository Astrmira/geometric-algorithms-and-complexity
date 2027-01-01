# K4-free B5: classification of all negative three-chord holonomy, exact conic chamber inequalities, and a local-global conjecture

## 1. Proved scope and conjectural scope

We consider a fully prescribed **ordinary fixed-circle** old demand graph H with no K4. Unlike triangle-free H it may contain triangles. We assume the necessary local Jordan crossing rule J and the already proved forced fan-order law F in T10585/T10615. For clarity, J says every two demanded chords with alternating distinct endpoints have a permitted exchanged pair. K4-freeness makes that exchange unique: both choices together with the two original demands would form K4. F says if a demanded chord u→v is crossed by spokes from a common old root x to opposite-cap old roots r, the spokes whose compatible forward literal state with u→v is **opposite** must precede all whose state is **same** in the u→v cap order. A same-then-opposite inversion creates old x self in any actual witness, as the general fan law already proves.

For K4-free H nontrivial F tests occur only when u and v are both neighbors of x: if neither is, J forbids any crossed spoke; if just one is, each switch is forced the same way. Thus this F is equivalently the full collection of induced closed-neighborhood feasibility checks (using the triangle-free universal-center adjacent-run theorem T10615, because the induced graph on N(x) is triangle-free in K4-free H). Necessity is known; no claim that it is generally sufficient yet.

**Proved new local theorem:** every three pairwise properly crossing demanded chords with an odd number of relative orientation flips force, on their six old endpoints, exactly one of two induced K_(2,2,2) graphs formed by alternate adjacent pairs as the independent classes. The local three-switch network has the correct old support in exactly one of its two generic geometric chambers; that chamber is characterized by a simple multiplicative strict inequality of rank-two positive conic differences. For even parity both local chambers have the same clean three-by-three oriented product support. This theorem is for the local three-chord arrangement, not arbitrary global switching paths.

**Independent broad conjectures** (not proved): K4-free J+F may characterize full physical feasibility; the stronger statement that it always admits a generic straight signed switching witness may follow from (i) simultaneous solvability of all negative-triple chamber inequalities and (ii) local three-chord correctness implying global exact old reach. We state and explain these after the proof, and do not infer them from bounded controls.

## 2. Exact classification of negative triples

Let six endpoints be numbered 0,…,5 in inherited circular order. Three pairwise intersecting chords with distinct old endpoints must be e0=03,e1=14,e2=25: after ordering their first endpoints, alternation of each pair means the second endpoints occur in the same order, with all first endpoints before the second block. There is no shared endpoint in a proper crossing.

Orient each e from its lower endpoint toward its higher. For the crossing pairs (e0,e1),(e0,e2),(e1,e2), let sign bit 0 mean the unique exchange respects these chosen forward states (tail–other-head, head–other-tail); sign bit 1 mean relative opposite (tail–tail and head–head). The sign mask stores the bits in that order. Its parity is invariant under reversing the orientation of any chord (two signs flip).

If parity even, assign a consistent forward orientation to the three chords. J forces precisely all nine demands between the three tails and three heads of these aligned orientations, because the three original chords and their six switched edges form this complete three-by-three product. Neither any extra same-side edge of H nor the metric arrangement is needed for the following observation: the local three-chord physical switching network in either chamber has a coherent forward progress graph and its mate reversal. Following original chords and single switches gives all nine cross pairs; no other local port reach or self is possible because no forward path can change to the opposite orientation (all local switches align). Its local reach is always a subset of H. This need not say the six-root induced H is exactly K3,3; H may have extra edges.

For odd parity the masks are 1,2,4,7. Cyclic relabeling old endpoints by +1 transforms the signs
`(s01,s02,s12) → (s02 xor 1,s12 xor 1,s01)`,
because the last chord reappears as the first with reference orientation reversed. Thus 1,4,7 are mutually cyclically equivalent, and 2 is invariant. Only two representative cases need analysis.

### 2.1. Mask 1 is impossible under J+F

The required nine base demands are
`03,14,25,01,34,05,23,15,24`.
These form triangles {0,1,5}, {2,3,4} joined by the three opposite matching edges. In particular crossing chords 03 and 15 (circle order 0,1,3,5) require at least one of 13 or 35 to be demanded: their other paired edges 05 and 01 are already demanded. Both cannot be present because together with the existing triangle edges and 03 they would form a K4 on {0,1,3,5}.

If 13 is present, choose root x=1 and oriented ground chord 3→0. The two opposite-cap spokes from 1 to 4 then 5 lie in that order on the arc 3→0 avoiding 1. They are demanded by the base graph 14,15. For the first crossing, 34 and 01 are demanded, while the opposite alternative requires 04 and 13; that alternative cannot both hold because the crossing has a unique exchange in K4-free H. Thus the first relative state is same. For the second crossing, 31 and 05 are demanded, relative opposite; the same alternative is forbidden by the same uniqueness. This is an F inversion. If 35 is present, choose root x=5 and chord 0→3, with spokes to 1 then 2 on its opposite cap arc. First exchange 01 and 53 gives same; second exchange 05 and 23 gives opposite. Again F contradiction. Therefore J would require an edge forbidden by F. (All four extra demands used in each tagging are explicitly present in the base graph plus the named edge.) This eliminates mask 1 and its two cyclically equivalent masks 4,7, for every graph size by restriction to six roots and their five-root fan subpatterns.

### 2.2. Mask 2 forces exactly one of two adjacent-block K222 inputs

Now base edges are
`03,14,25,04,13,02,35,15,24`.
On {0,2,4} and {1,3,5} they form two triangles, joined by the opposite-edge matching. The only possible remaining six old edges are the boundary cycle `01,12,23,34,45,50`. No two incident extras can both be added: their common vertex would then be adjacent to all three vertices of the opposite triangle, creating K4 with it. No opposite pair of disjoint extras on that six-cycle can both occur either: e.g. 01 and 34 with the base edges 03,14,04,13 yield complete K4 on {0,1,3,4}, and cyclic rotations handle the other two. Thus if there is at least one extra edge, all extras belong to its alternating matching of size three (the remaining nonincident, nonopposite possibilities), a direct six-cycle check.

Crossing base edges 02 and 13 force either both extras 01,23 or extra 12 (its paired edge 03 already demanded), so the extra set is nonempty. If it belongs to alternating matching {01,23,45}, the same crossing forces both 01,23, because 12 absent. The cyclically shifted crossing 24 and 35 forces 23,45 (the other 34 absent, paired 25 present), so all three odd-boundary extras occur. If it belongs to {12,34,50}, rotate this argument by one old root, preserving the base graph. Thus the only possibilities are the complete tripartite graph with independent classes (01),(23),(45) or with (50),(12),(34). They are exactly the two alternate adjacent-pair partitions. Both graphs are feasible by the already proved consecutive multipartite classification, so this local necessity is exact. This proof does not assume more than K4-free J+F and the three crossings.

## 3. Two chamber outcomes and the conic determinant/product identity

For just the three opposite chords let crossing IDs 0=(e0,e1),1=(e0,e2),2=(e1,e2). Because any two properly crossing chords share no old endpoint, the only triple of pairwise crossings on the selected six endpoints is these three lines. Two generic combinatorial types:
- type 0: along oriented e0,e1,e2 the orders are respectively (0,1),(0,2),(1,2).
- type 1: all three orders reverse.

To see these are all possibilities, cut by e0. The other two chords cross e0 and their first endpoints lie on its same boundary cap, both second endpoints on the other. The order of their two e0 crossings determines which cap contains their mutual crossing by Jordan alternating endpoint order. Thus the remaining two orders also determined. Both types occur in explicit rational convex conic stocks from the prior K222 metric-chamber boundary control. For odd mask 2, the small actual matched-pole networks with these lists have exact old terminal supports respectively:
- type 0: K222 with missing independent pairs 01,23,45;
- type 1: K222 with missing independent pairs 50,12,34.
In each local network self absent. This is a finite actual literal calculation with only three paid banks: compute both orientation transitions at each crossing split and continue along one segment to the next site or boundary terminal. The native replay supplies the six source reach sets and actual rotations/Euler for the two types and all sign masks. Because a true path along just those three original chords follows the same transitions after subdividing segments at every other arrangement crossing, any global exact straight-switch arrangement of K4-free J+F must satisfy this local type requirement for every odd triple. Otherwise one of its forbidden old pairs from the alternative K222 is learned already along those three chords. No global extension can erase that path.

For strictly increasing conic parameters a<b<c<d<e<f representing the six ordered old vertices as (t,t²), the three opposite chord lines have equations y=(a+d)x−ad, etc. The first two crossings along line a--d have abscissae
\[
 x_{01}=\frac{ad-be}{a+d-b-e},\qquad x_{02}=\frac{ad-cf}{a+d-c-f}.
\]
Both denominators are strictly negative, since a<b<c and d<e<f, so their product is positive. The sign of (x_{01}-x_{02}) is the sign of the following exact polynomial (expand and cancel):
\[
\begin{aligned}
&(ad-be)(a+d-c-f)-(ad-cf)(a+d-b-e)\\
&\qquad=(b-a)(d-c)(f-e)-(c-b)(e-d)(f-a).
\end{aligned}
\tag{1}
\]
Thus the first adjacent-pair partition {ab,cd,ef} of independent nonedges requires type 0, equivalently
\[
\boxed{(b-a)(d-c)(f-e)<(c-b)(e-d)(f-a).}\tag{2}
\]
The other alternating partition {fa,bc,de} requires the strict opposite comparison. In words **the product of the three nonedge pair differences must be strictly smaller than the product of the three opposite alternating demand pair differences**. Since the pairs on both sides form perfect matchings of the same six labels, replacing the conic parameter by a Möbius parameter multiplies each pair difference by the determinant magnitude and two endpoint denominator scales, and multiplies both full products by the same positive factor. Equivalently in a rank-two totally positive 2×n point matrix, each pair difference is its ordered Plücker coordinate Δ_ij (up to positive homogeneous scales at the endpoints), and the requirement is a strict comparison of two degree-three Plücker monomials. Taking logs gives a strict linear inequality between three log Plücker entries on each side, although the log coordinates themselves must satisfy the rank-two positive constraints, so unconstrained linear programming on independent entries would not prove realizability.

This identity is an exact local geometric theorem for actual conic realizations. It provides a natural bridge to positive Grassmannian/interval clustering, not a proof that simultaneous inequalities for every odd triple always admit a common conic geometry.

## 4. Bold independent local-global conjectures and why they are substantial

**Conjecture A (five-old local obstruction completeness for K4-free full H).** A fully prescribed fixed-circle K4-free old demand graph is a true B5 feasible graph iff it satisfies J and F (equivalently J plus every induced old closed neighborhood satisfying its known universal-center test). Thus all infeasibility of this graph class would be witnessed by the four-root Jordan or five-root forced fan order obstruction. This contains the established triangle-free J iff as its zero-triangle boundary. It would explain why triangles create metric dependence but not a higher-order global obstruction once the local fan law is satisfied. A counterexample would be a truly non-realizable finite full K4-free demand graph passing every J+F condition, not just a failed straight layout. No claim of proof.

**Conjecture B (strong straight-switch factorization).** For every K4-free H satisfying J+F:
1. There exist strictly ordered real conic parameters satisfying every forced strict inequality (2) and its rotated counterpart for all induced adjacent-pair K222 triples of crossing chords.
2. For any generic such satisfying metric arrangement, its unique-sign straight matched-pole comparison network has exact H and no self. Equivalently local correctness of all three-chord crossings plus the necessary root fan law eliminates all longer false routes.

These two assertions together imply Conjecture A, but neither follows simply from unique crossing signs or the local theorem. Assertion 1 is a simultaneous positive rank-two Plücker monomial inequality feasibility problem, involving potentially many overlapping six-root constraints. It might have a constructive solution via an interval/tree metric and conic hierarchical coordinates, or it might fail for deep globally coupled triangle structures. Assertion 2 asks for a true local-to-global cancellation/shortcut theorem in piecewise straight signed literal paths. A counterexample to 1 may nevertheless have a valid curved/multi-bank actual B5 witness; a counterexample to 2 is an actual generic arrangement satisfying every required chamber and F with a longer false literal path. Neither counterexample alone would refute A. We do not mix these scopes.

This is not merely a restatement of the open pricing problem: the conjecture would reduce an entire non-bipartite, triangle-bearing physical planar reachability class to a bounded obstruction vocabulary, and tie its geometry to a well-defined algebraic sign structure of rank-two positive coordinates. It gives an independent strong explanation of why a single local failure like the K222 bad arrangement arises, yet why a different metric chamber repairs it.

## 5. Native bounded controls and precise limits

The standalone local native verification enumerates all 6-old labeled H with the three opposite chord demands, retains K4-free support and unique permitted exchanges, checks J and then all F tests, and classifies their sign mask. It also constructs actual local three-pair networks for both allowed intersection orders and all masks, with independent literal BFS and rotation audit (even parity cases and the two valid odd-parity chambers). The algebraic polynomial identity can be checked by exact integer expansion/evaluation. The arbitrary-n local theorem above is proven via restriction and the explicit forced fan/prism analysis, not the native census.

Separate discovery controls (not included as proof or used to claim the conjectures) found:
- all 4030 dihedral representatives among 54474 labeled 7-old nontrianglefree K4free J+F stocks obtained a valid exact straight chamber in repeated generic rational sampling;
- in 16120 tested generic arrangements of those representatives, exactly seven failed, and every one had an explicitly wrong local odd-triple chamber; no instance with all triple chambers correct but globally wrong was observed;
- random K4free closure on larger n gives harder many-constraint positive metric search; failed finite sampling is not a feasibility proof.
The conjecture remains explicitly conjectural regardless of these observations. A and B are natural independent research questions grounded in geometric structure, not an extrapolated finite computation theorem.
