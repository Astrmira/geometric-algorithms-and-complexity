# All-one ternary mixed-volume theorem and complete arbitrary-child closure of every three-root tropical macro

**Status: proved.** The second actual all-three-role triangle c(i,j)=i (all-one) satisfies exact positive-count and continuous anti-blocking volume superadditivity for arbitrary children. Together with the independently proved all-two triangle and arbitrary-arity two-color macro theorem, this closes the actual feasible-count invariant for all hierarchies whose macro nodes have at most three children. Larger all-three-color primes and the unrestricted geometric ES conjecture are still open.

## 1. The remaining actual ternary prime

For three distinct pair-generic tropical roots, the directions on an unordered pair have distinct maximum/minimum roles; the third role is its omitted role. If the three edges do not have three different omitted roles, then some role is omitted from none of the edges, and the corresponding directed class relation totally orders the macro; this is the preceding two-color theorem.

Otherwise relabel the macro roots so that the edge opposite vertex i omits role i. Thus for any pair i,j, its two directed classes must be i and j. Call the pair source-type if c(i,j)=i,c(j,i)=j, and destination-type if c(i,j)=j,c(j,i)=i. Every actual class-r directed relation is transitive: both differences z_r−z_s, s≠r, strictly increase along such an arrow. If exactly one pair i,j is source-type, then on its adjacent two destination-type edges c(k,i)=i and c(k,j)=j, while c(i,j)=i; transitivity would require c(k,j)=i, contradiction. If exactly one pair i,j is destination-type, then c(i,j)=j and c(j,k)=j on a source-type edge; transitivity would require c(i,k)=j instead of its actual i. Hence no mixed assignment is possible. The only remaining all-three-role triangles are c(i,j)=i (all-one) and c(i,j)=j (all-two). Both genuinely occur; e.g. (a,b,0)=(141,8,0),(22,139,0),(175,140,0) has source-type after labeling the roots by their unique outgoing class (1,0,2). The separate all-two construction gives the other type.

We prove the all-one case here. Let D_i be arbitrary finite coordinatewise downward nonnegative integer sets, with positive count |D_i^+|. Empty inputs may be discarded and reduce to the at-most-two-child theorem. For the continuous counterpart let D_i be compact anti-blocking convex bodies, replacing positive counts by Lebesgue volumes. Set
  S_i = D_i ∩ {x_i=0},      M=S_0+S_1+S_2.
These are plane downsets and their Minkowski sum. With a source-type macro any occupied child seeing another child must set its own coordinate to zero. Therefore the complete exact parent face-union operation is simply
  U = D_0 ∪ D_1 ∪ D_2 ∪ M.
Indeed all contributions from two or three children are contained in M, because all S_i include the origin; conversely the full triple yields M.

## 2. A mixed-volume lemma for arbitrary plane downsets

Use positive two-dimensional lattice counts A_i=|S_i^+|, where positivity refers only to the two coordinates of its plane. Put w_ij=max_{x∈S_i}x_j for j≠i, so these are six nonnegative integer extents. We prove the strong independent inequality
  |(S_0+S_1+S_2)^+| ≥ Σ_i A_i Σ_{j≠i} w_ji.          (1)
In the continuous analogue A_i is planar area and the left is three-dimensional volume. For convex plane bodies the right side can also be identified with the six repeated-body terms in Minkowski's mixed-volume expansion, since the plane-normal width of S_j in coordinate i is w_ji. But our proof does not require convexity of the plane downsets, nor a mixed-volume theorem for arbitrary nonconvex bodies.

First consider the following elementary planar inequality for two downward sets X,Y⊂Z_{≥0}², each containing the origin:
  |(X+Y)^+| ≥ |X^+|+|Y^+| + width(Y) height(X).      (2)
Indeed X contains its full vertical axis segment up to height(X), and Y its full horizontal axis segment up to width(Y). Their sums yield the bottom-left rectangle 1≤x≤width(Y), 1≤y≤height(X). Also translate X^+ by (width(Y),0), which lies in Y, and Y^+ by (0,height(X)), which lies in X. All three positive sets lie in X+Y and are mutually disjoint: the first lies in the indicated rectangle, the second strictly to its right with y≤height(X), and the third strictly above it with x≤width(Y). The same statement with the coordinate roles exchanged holds. Zero extents cause no difficulty: empty rectangles or translated sets are simply absent. In the continuous version translation gives the corresponding three domains disjoint up to coordinate-line boundaries, hence the same area inequality.

Write x=x_0,y=x_1,z=x_2. For fixed y≤w_01 let f_0(y)=max{z:(0,y,z)∈S_0}; for x≤w_10 let f_1(x)=max{z:(x,0,z)∈S_1}. Then R=S_0+S_1 has vertical fiber at any such (x,y) exactly 0≤z≤f_0(y)+f_1(x). Consequently
  |R^+| = A_0 w_10 + A_1 w_01.                    (3)
This remains true for degenerate axes by the empty-sum convention. Its nonnegative z-slices R_z, interpreted as two-dimensional downsets in (x,y), are nonempty for each 0≤z≤c+d, where c=w_02 and d=w_12: both highest z-axis endpoints can be added. Since S_2 sits in the plane z=0, the z-slice of M is exactly R_z+S_2. Apply (2) in every positive slice. All slices contribute their original |R_z^+| plus A_2, so summing already pays the right side of (3) and A_2(c+d).

We now pay the two remaining terms by choosing the direction of (2) separately in each slice; this is a genuine layered reallocation rather than a single fixed product bound. For 1≤z≤c choose the cross term w_20 height(R_z). For every y with (0,y,z)∈S_0, that point is in R (S_1 contains the origin); hence the height of R_z is at least the width in y of the z-slice of S_0. Over these z values the sum pays at least w_20 A_0. For c<z≤c+d choose instead w_21 width(R_z). Its width in x is exactly the width in x of the (z−c)-slice of S_1: f_0(y)≤f_0(0)=c, and attaining y=0 realizes this bound. Thus the sum over these remaining z values pays w_21 A_1 exactly. Empty slice ranges if c=0 or d=0 are allowed. Adding all contributions proves (1).

The same proof with integrals gives continuous (1) for compact downward plane sets. In particular it applies to compact anti-blocking convex plane sections. Each Minkowski sum is compact, every slice is measurable, coordinate boundaries have measure zero, and the vertical fiber identity and disjoint translated planar regions remain true. By Fubini the cross payments are the integrals over [0,c] and [c,c+d], as above. No limiting assumption of smoothness is needed.

## 3. Multiplicity budget and all-one superadditivity

Let C_i be the unbounded cylinder defined by x_{−i}∈S_i (with all three coordinates nonnegative). Each D_i is contained in C_i by downward closure. If x∈C_i∩C_j with i≠j, its two coordinate-plane projections lie in S_i,S_j. Their sum has the original x_i,x_j and double the remaining coordinate x_k. Since a Minkowski sum of downward sets is downward, x∈M. Explicitly the downward property of the Minkowski sum follows by distributing each desired coordinate decrease among its nonnegative summands.

Therefore outside M different D_i are disjoint, and their positive cardinalities (or volumes) outside M are exactly covered once by U. It remains to pay the total original multiplicity inside M. But the maximum coordinate i of M is w_ji+w_ki, and the projection of D_i in the other two coordinates lies in S_i. It follows that
  |D_i^+∩M| ≤ A_i (w_ji+w_ki),
with the exact analogous volume inequality by slicing. Summing and invoking (1) shows that M itself can pay all original child multiplicity there. Adding the disjoint parts outside M yields
  |U^+| ≥ Σ_i |D_i^+|,
and identically Vol_3(U) ≥ Σ_i Vol_3(D_i) in the continuous setting.

This proof uses the actual feasible-count sets, not a relaxed table of widths and capacities. It establishes the all-one ternary closure even if child sets are arbitrary nonconvex finite downsets. The continuous argument holds for compact anti-blocking convex bodies, and its independent mixed-volume lemma applies more generally to compact downward plane sets as stated.

## 4. Complete ternary hierarchy consequence

Section 1 and the previous two-color theorem show that every actual pair-generic three-root macro is either covered by the arbitrary-arity two-color theorem, the new all-two triangle theorem, or this all-one result. Thus at every node of any actual substitution hierarchy with arity ≤3 (or with larger two-color nodes), the integer actual feasible-count volume satisfies |D_parent^+|≥Σ|D_child^+|. A single-root leaf has one positive count triple (1,1,1). Induction yields N_inner≤|D_stock^+|≤binom(G_stock(∅),3) throughout these hierarchies. Continuous convexified role-count bodies likewise satisfy the corresponding volume lower bound. This strengthens the previously proved scalar-capacity result for recursively binary/ternary modules: the true downsets themselves now satisfy the stronger invariant and work for arbitrary child sets. It does not imply that an arbitrary real stock admits such a decomposition.

## 5. Independent exact controls

Run node check.js and compare control.json. The code first independently checks the eight possible omitted-role-distinct class assignments: exactly the two uniform assignments are transitive. It records 1,982 actual integer tropical triangles with three different omitted roles, 986 all-one and 996 all-two, and verifies no mixed type occurs. It then checks the entire face-union identity/volume and integer count for 17,359 full input triples: 14,859 exhaustive triples of all downsets in the small binary boxes, 1,500 random integer downset triples, and 1,000 further rational-polyrectilinear volume triples with exact coordinate-breakpoint integration. Besides these, 5,000 independently random plane-section triples verify the stronger mixed-volume inequality directly. All 22,359 mixed-prism budget checks, 212,555 planar strip/slice inequalities, and 725,422 outside-M disjointness checks pass. There are 2,181 equality cases for full parent superadditivity and 3,858 equality cases in (1), including degeneracies. Integer arithmetic remains below the exact-safe numerical range in the chosen controls. These are independent replays of the proofs, not empirical claims of the unrestricted conjecture.

The central remaining question is whether *all* actual three-color macros, including irreducible larger ones, obey this same anti-blocking/positive-count superadditivity. The present theorem resolves all ternary macro types, not that global question.
