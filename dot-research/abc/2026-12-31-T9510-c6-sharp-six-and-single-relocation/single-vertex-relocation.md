# C6: complete forbidden-polyhedron formulation for relocating one vertex in a proper tetrahedral family

This generalizes the shared-vertex two-face relocation lemma from the six-conflict diagnosis. It applies to any fixed finite tetrahedral family with a single label p allowed to move; all other labels are fixed. It gives a complete finite disjunctive linear feasibility characterization for repairing the candidate label while retaining pair intersections and full volumes. It does not itself provide a global simultaneous relocation theorem.

Assume the combinatorial family is linear (two four-sets have at most one common label); all fixed labels distinct and all fixed tetrahedra that are to be retained full-dimensional. Pairs not using p are unaffected. For a pair using p in both tetrahedra, write them as conv(p,A),conv(p,B) with fixed opposite triangles. If A∩B≠∅, it is impossible to repair that pair by relocating p while both remain full. If disjoint, the admissible p positions are exactly outside A+cone(A−B) and B+cone(B−A), together with full-volume/label-distinctness. This was established in the preceding packet via the shared-origin segment equation.

## Pair using p in only one tetrahedron

Let T(p)=conv({p}∪A), where A the other three fixed vertices, and let B be a fixed tetrahedron of the pair. Let S be the allowed common-label intersection (either empty or one fixed point q∈A∩B). If A∩B contains anything beyond S, repair by moving p is impossible, because A is a fixed subset of T(p). Otherwise assume A∩B=S. With T(p) full-dimensional and p distinct from all other labels,
  T(p)∩B = S  if and only if  p∉F,    F=B+cone(B−A).

Necessity/sufficiency: an unwanted intersecting point x∈B\S must have x=λp+(1−λ)a, a∈A, with λ>0 (else x∈A∩B=S), so p=(1+t)x−ta with t=(1−λ)/λ≥0 and p∈F. Conversely any p∈F can by convexity be represented as p=(1+t)b−ta for b∈B,a∈A,t≥0; write cone(B−A) as finite nonnegative sum and average its B/A endpoints. Then b∈T(p)∩B. If b is q∈S, p would lie in the affine plane of A since q,a∈A, contrary to T(p) full-dimensional. If S empty there is no exception. Hence b is unwanted. The t=0 case p=b is also unwanted by distinct labels and full volume.

If current T(p) and B are proper, the recession cone cone(B−A) is pointed: strict separation when disjoint gives a strictly signed linear functional on all nonzero difference generators; at a shared q, strict separator through q is strictly signed on all such nonzero generators (the only zero case q−q). Thus in the repair setting preserving any currently proper pair, F has a finite exact halfspace description by the homogenized cone method. Cone rays (b,1) for vertices of B and (b−a,0) for vertices of B and A; the latter zero rays can be removed. B full makes the homogeneous span all R⁴, and pointed recession/no negative last coordinate implies the homogeneous cone pointed. Enumerate all triples of independent homogeneous generator rays, take the integral cofactor covector, test both signs nonnegative on every generator, and retain. This includes all facet inequalities (redundant ones harmless). It yields exact finite affine inequalities for the forbidden p polyhedron.

## Exact relocation characterization

For every previously correct pair involving p:
- if both use p, exclude its two forbidden polyhedra;
- if only one uses p, exclude its one forbidden polyhedron.
For target failed pairs, first test the fixed opposite parts; if they already intersect beyond allowed, p-only repair is impossible; otherwise use the same cone construction when the recession is pointed (more generally compute ordinary finite Minkowski-sum halfspace form, possibly with lineality).
For every tetrahedron containing p, require p not to lie in the affine plane of its three other labels, and require p not to coincide with any other label. These are finite disequalities (each may be handled by finite disjunctions of affine strict inequalities). Thus the valid relocation locus is a finite union of open polyhedral cells specified by picking at least one violated inequality from every forbidden polyhedron, along with nondegeneracy. Existence in a prescribed open polyhedral neighborhood is decidable by finite rational strict linear feasibility, with no assumption that all previous separating plane normal choices remain fixed. Strictness and full dimension are essential; if allowing volume degeneration or new label coincidences the claimed iff must be changed.

This furnishes a geometric alternative to fixing all previous separator normals in a coordinate-update LP: the forbidden-polyhedron condition accounts for every possible separating plane automatically for fixed other labels.

## Application probe (numerical, not an exact negative conclusion)

For the previous 4-conflict full-61 bank, all four failed opposite-face pairs are strictly disjoint. We constructed the forbidden-cone facets for every relevant prior positive pair and each target conflict, and searched single-vertex movements at labels 20,40,25,37 with all other labels fixed. At box halfwidth 2000 in physical coordinates, the finite disjunctive model (before any fixed normal restriction) had respectively 48,73,55,63 nontrivial forbidden sets after conservative pruning of cones whose existing violated facet stays violated throughout the box. With original volume sides retained, numerical MILP searches did not find positive-margin relocation of any of those labels. These outcomes do not constitute exact global or bounded-box nonexistence proofs: solver tolerances, untested larger boxes and potentially volume-side changes are not closed here. The analytical characterization above is exact; the probes motivate simultaneous multi-label repair or retargeting orientation sectors.

This theorem does not reduce the full 64-label simultaneous problem to independent single-label moves. Coupled motion remains necessary where forbidden polyhedra of three or more moving objects evolve together.
