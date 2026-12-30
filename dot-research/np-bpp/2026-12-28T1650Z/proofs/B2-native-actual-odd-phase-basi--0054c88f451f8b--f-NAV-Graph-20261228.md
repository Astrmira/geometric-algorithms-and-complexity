# Guided rank-core branching for joint actual phase basis and P4 tags: restriction lemma, linear complement conflict cores, and measured exact non-X rank search

**Goal and scope.** This is a stronger mechanical acquisition backend for the preceding NAV–C4–Graph small-non-X phase-basis theorem. Instead of blindly enumerating every actual-line span of rank <=k, grow a subspace by verifiable unhit-plane or conflict-core rank increments. The central new point is an exact **restriction lemma**: any comparator non-X span H* can be restricted to a subspace H⊂H*, with a newly chosen basis on H (some new difference axes tagged X), preserving all internal actual row factors and retaining every original comparator axis in H. This makes a failed internal/external tag basis test or external linear projection test a true rank-branching certificate relative to any larger comparator. The result is deterministic conditional QP, with measured core branching width and no universal small k. No raw experiment.

We use the exact C4 rank2 single-forbidden-affine-event P4 classification and the preceding NAV joint-basis proof: the actual odd chart, unary-rank saturation, rank-two row planes, strong guard signs, actual linear projection complement synthesis, and exact implicit-factor semantic solver. This note improves the structural search; it does not assert a generic favorable chart, target, or small paid gap.

## 1. Problem and necessary local structure

After exact GF(2) odd-chart acquisition and target-safe rank<=1 saturation (as in the mother proof), let V be the d-dimensional phase-normal space. Every still active original row owner has a rank2 plane W_r, whose three nonzero lines are the original actual material normal labels, and a specified forbidden linear evaluation chi_r on that plane (all its original bits equal one). All original exact targets satisfy the chart and exactly avoid these rank2 forbidden events. This is a true exact phase problem, not an approximation.

A comparator consists of any full ordered basis B* of V and a common coordinatewise P4 tag assignment (A,O,M,X) on that basis preserving EVERY such actual row factor. Let H* be the span of its non-X basis axes; assume dim H*<=k. We do not know B*, H*, or its tags. H* might have virtual basis generators; the previous actual-line lemma proved an equivalent one with actual-line span, but the present branching argument only needs existence of some H* of this kind.

The rank2 local classification supplies these facts:
* In support-size two, the row is a binary forbidden-bit-pattern clause. Its two involved basis axes both lie in W_r. At least one non-X is needed; if the other tag X, the non-X must be the strong guard A/O at its forbidden bit.
* In support-size >=3, a preserving row has a unique coloop basis axis g in W_r, tagged the strong guard at its forbidden value. The other independent normal after eliminating g's coefficient is a residual parity form supported on the remaining involved basis axes. Residual support >=3 forces all X. Residual support size two forces equality or duality of their tags, hence both X or both non-X. Any two X tags preserve either of its allowed affine parity equations.
* For any supplied phase basis this local tag relation has an exact ordinary 2SAT encoding (C4), or equivalently the exact fixed-domain P4 tag backend. No approximate tag query is needed.

In particular every actual plane contains at least one non-X basis line. If W is not contained in H*, it meets H* in exactly its unique strong guard basis line and has its residual parity entirely in the X complement of the comparator. Its natural projection pi*:V→H* with kernel span of comparator X axes maps W into this guard line. If W⊂H*, its support cannot contain any X axes of the comparator, by linear independence of the full basis.

The search grows a subspace H, intending H⊂H* along a complete comparator-compatible branch. Unlike the earlier enumeration of H as EXACT non-X span, our tests at H explicitly **allow X axes inside a basis of H**. The final actual non-X dimension is then at most dim H. This distinction is essential for the restriction lemma and may produce smaller non-X count than the branch rank.

## 2. Restriction lemma: preserving internal rows on a smaller normal subspace

Assume H⊂H* for one comparator. Consider every row W included in H, called internal at H. There exists an ordered basis B_H of H and P4 tags on its coordinates preserving all these internal rows simultaneously, with the following stronger agreement property:

    Every original comparator basis axis belonging to H is retained
    as an individual basis vector in B_H with its original tag.     (1)

This does not claim the same coordinatewise operation is merely restricted in the original coordinates. We construct a new basis of H and may explicitly retag newly introduced difference axes by X.

Take all original comparator basis vectors in H. Since H⊂H*, these are all non-X. Also consider the remaining comparator non-X axes (the basis vectors of H* outside H). Partition those axes into classes by their exact nonzero residues modulo H (equal elements of H*/H). For each such class C choose one of its basis axes b_0 as root. Include in B_H the vectors b+b_0 for every other b in C; by equal quotient residue these are all in H. Their union with the original comparator axes in H is linearly independent. Proof in the original independent comparator basis: each class's difference vectors have distinct non-root coordinate pivots and shared root, different classes have disjoint supports, and these supports are disjoint from all included original axes in H. Extend this independent set to any full basis of H. Give included original axes their original tags; give every difference axis and every additional basis axis the tag X.

Check each internal row W⊂H. If its comparator support is two, both comparator axes belong to W and so are in H, retained individually with their original tags. W is still expressed on those two basis axes, and preservation unchanged. If its comparator support is >=3, the coloop g belongs to W⊂H, is retained individually and keeps its strong guard tag. The residual form r' is in W⊂H⊂H*. The comparator cannot have an X axis in its expansion, since H* is the coordinate span of exactly the non-X axes. Residual support >=3 would force every residual tag X, impossible. Therefore this is exactly a residual pair h+k of comparator non-X axes. There are only two possibilities:
* if one of h,k belongs to H, their sum r' belongs to H, so both do. Both original axes are retained individually with original tags; their parity preservation remains valid.
* if both lie outside H, h+k∈H means they have the SAME nonzero quotient residue and lie in one chosen difference class. Their sum is either a single new difference vector (one is the root) or the sum of two such vectors; all these new basis axes are tagged X. Thus the same residual parity form is now a parity on one or two X axes, which preserves either affine parity fiber. The retained g tag is still its strong guard: for output forbidden guard bit all three input guard bits must be that bit, and the residual X parity of the three equal allowed bits stays allowed. Hence this transformed local row is preserved.

No internal row involves an additional H-extension basis vector that was not explicitly used above, because its entire span is expressed by the retained axes and class differences just treated. This proves the lemma simultaneously for all internal rows and establishes (1).

The restriction lemma is not a decomposition of an arbitrary hard factor family by projection. It uses specifically the rank2 native odd-plane classification, plus H⊂H* (so that an internal residual support of size>=3 all-X is impossible). The allowance of X on some axes of H is real, not a bookkeeping convention: it is how mixed virtual comparator pair sums are represented without retaining their individual outside-H axes.

## 3. External comparator planes and simultaneous complement projection

At a search node H, suppose every actual row plane is hit by H, i.e. W∩H nonzero. Every external row W not contained H has exactly one intersection line with H; denote its unique nonzero vector g_W.

If H⊂H* for a comparator and W also remains external to H* (W not contained H*), then W∩H*=span of its comparator strong guard basis vector. Since H intersects W and H⊂H*, the current line g_W must equal that actual comparator basis axis, and g_W∈H. Therefore the basis constructed by the restriction lemma contains this **individual** guard vector with its original strong sign chi_W(g_W). This remains true for every such external row simultaneously. If a row becomes internal in H*, this assertion need not hold and is not used.

Given a current H (with all W hit), consider the unknown projection pi:V→H with pi|_H=id. For every external row impose

    pi(W) subset span(g_W).                               (2)

In any fixed reference basis of H, the component constraints of (2) are ordinary binary linear equations in entries of pi, since pi(W) required to lie on a known one-dimensional line. This description is intrinsic to H; it does not depend on the H basis we subsequently choose for operation tags. Test the entire system exactly by Gaussian elimination.

Why is an infeasible projection system a sound core for larger comparator extension? Let pi*:V→H* be the comparator's natural coordinate projection along its X axes. Choose any linear retraction rho:H*→H with rho|_H=id (exists by extending a basis of H inside H*). For every current external W remaining external to H*, the local comparator property gives pi*(W) subset span(g_W)⊂H. Hence

    pi = rho composed with pi*

is identity on H and satisfies (2) for ALL such rows. Thus whenever a set of current external row projection requirements is infeasible, every comparator H*⊃H must make at least one row of that set internal.

If (2) holds and a chosen basis of H contains each g_W tagged its required strong guard, choose ANY basis of U=ker pi (complement to H), tag all of U's axes X. For an external W, choose h∈W outside g_W. The form r'=h+pi(h) is nonzero in U, and W=span(g_W,r'). In the new basis this is a strong guard axis and a nonzero parity form entirely supported on X axes. By the direct strong-guard/allowed-parity argument the row is preserved, including residual support one. Internal rows W⊂H depend only on the chosen H basis and its tags. Consequently complement feasibility and internal/guard-tag basis feasibility can be tested separately and then combined. The choice of pi has no effect on internal factor tag constraints, and the choice of H basis has no effect on intrinsic condition (2).

## 4. Exact external guard-requirement core for H-basis feasibility

For current H with all planes hit, every external row W demands that g_W itself occur as a basis vector of H and that vector's tag be the strong A/O dictated by chi_W(g_W). Such a demand is exactly a type

    (g_W, strong-sign),

with at most 2(2^{dim H}-1) distinct types. Several actual external rows may impose the same type. Deduplicate the *tag requirements* by their type, remembering one actual representative row for each. Projection constraints need not be identical between such rows; the deduplication here concerns only the H-basis/guard-tag feasibility problem.

Define the exact small-basis oracle for a subset of these external requirements:
* enumerate every ordered basis of H (at most 2^{(dim H)^2});
* require the named g vectors to appear as individual basis axes (reject that basis otherwise);
* express each internal actual plane W⊂H in that basis and build its exact local P4 tag restrictions using C4's rank2 classification;
* require the specified strong guard tags on named axes; allow ANY P4 tag, including X, on every other H basis axis;
* solve the resulting ordinary exact 2SAT tag bank (or exact P4 backend).
Accept if any basis/tag solution succeeds; a failure is exhaustive for the small H basis space and the chosen external requirements.

Suppose this oracle is infeasible for a collection C of actual external requirement types. Choose one actual representative row for each type in C. Any comparator H* extending H must make at least one of those REPRESENTATIVE rows internal. Indeed, if every representative remained external, its unique comparator guard axis is exactly g_W∈H with the required sign. The restriction lemma constructs a basis of H preserving all internal rows and retaining those original comparator axes and signs. This would satisfy every identical type constraint in C and contradict infeasibility. Other rows with the same type may or may not become internal; they impose no different tag condition in this oracle. It is sufficient to branch on only the chosen representative for each failed type, because the contradiction specifically proves at least one of those particular representatives cannot remain external. This addresses duplication without assuming owner sets or projection equations coincide.

If the oracle is infeasible even with no external requirements, the restriction lemma rules out EVERY comparator H* extending H. This is a true prune for the structural search, not an exact NO certificate for the original Boolean problem. If feasible with no external requirements but infeasible with some, obtain an inclusion-minimal core of requirement types by deleting them one at a time and retesting the exact oracle. Monotonicity of infeasibility under adding requirements makes this valid; the core remains infeasible and nonempty. It has at most the stated number of distinct types, independent of the number of duplicate actual rows. In easier cases, a linearly dependent set of required axes or two opposite signs on one line directly supplies a small core; the exhaustive small-basis oracle handles all other possibilities.

## 5. Guided exact rank search and measured complexity

Start H={0}. Given an upper bound k on comparator non-X dimension, recursively perform:

1. If dim H>k, reject this structural branch.
2. If some actual row plane W is unhit (W∩H={0}), branch on adding one of its three actual nonzero lines to H. Any comparator H* extending H hits W in some non-X basis line (local classification), and that line is one of these three. At least one child remains contained in H*. Each child adds one independent line, increasing rank by one.
3. Otherwise every W is hit. Build the external linear projection system (2). If infeasible, extract an inclusion-minimal core of actual external row equations (group all equations of a row together) by deleting rows and rerunning Gaussian feasibility. Identity on H alone is feasible, so the core is nonempty. By §3 every comparator extension must make at least one core row W internal. For each of these actual rows branch to H+W. As W already intersects H in a line but is external, this raises rank by exactly one; either non-H line of W gives the same child span. Deduplicate identical children if desired.
4. If projection feasible, run the exact small-H-basis oracle with all external requirement types. If infeasible, obtain its minimal type core. Empty core excludes any comparator extension by §2; return structural branch failure. For nonempty core branch to H+W on one actual representative row W per type, sound by §4. Every child raises rank one.
5. If both solves succeed, combine the computed H basis/tags with ANY kernel basis of the computed pi, all tagged X outside H, as proved in §3. This is an exact preserving full phase basis and common P4 tuple, using at most dim H<=k non-X axes. Return it after exact verification on the actual row-factor bank.

There is **no fallback enumeration of arbitrary H superspaces** in this procedure. Every rank increment comes from an actual unhit plane or a literal failed projection/tag requirement core. At each node on a comparator-compatible path (H⊂H*, dim H*<=k), if the procedure has not succeeded, an appropriate child is contained in H*: steps 2–4 proved precisely this. Starting at zero and increasing rank by one, some path must succeed by depth k whenever any comparator exists. If the entire bounded search is exhausted, it proves nonexistence of a comparator with <=k non-X axes (not original NO). The previous actual-line span lemma remains useful as an independent structural result but is not needed to assume any supplied actual-generated H* here; all newly used directions are actual lines as acquired.

Let B be the maximum measured branching width of the actually visited nodes: 3 for unhit planes, the size of the extracted projection row core, or the size of the extracted external requirement type core. Every node has depth at most k, so there are at most sum_{j<=k} B^j <= (B+1)^k nodes, with polynomial actual linear algebra and at most 2^{k²} H-basis enumeration per oracle call. Core extraction repeats the relevant test at most the number of external rows/types, polynomial in input size (or the 2^{O(k)} types). Hence exact running time

    (B+1)^k 2^{O(k²)} poly(N,d).

The basis/type branch width is bounded by 2(2^k-1) even before core minimization; the actual projection cores can be long, and no universal constant bound is claimed. With measured small cores this can be substantially less than blindly enumerating N^k actual-line generators; the worst-case projection branching still gives the original N^{O(k)}2^{O(k²)} form. For k=O(log N), B<=poly(N), this is the desired conditional N^{O(log N)} complexity. For B bounded by 2^{O(k)}, it is 2^{O(k²)} poly(N). These are conditional measured parameter statements, not an unconditional general B2/NP algorithm.

As in the mother theorem, on a successful structural acquisition the exact implicit mixed semantic backend solves the complete actual odd phase factor bank in the new invertible basis, and the original physical word is evaluated and checked exactly. Exact semantic infeasibility on that complete chart is true original no-exact-target. Exhausting only the structural comparator search is UNKNOWN about original exact satisfiability.

## 6. Fixed finite guided-core and restriction controls

All controls here are symbolic actual rank2 forbidden affine factor tables (not raw physical cubic stocks); the companion exact finite replay verifies their claims.

### Tag-core internalization

Take phase normals g,u,v. Let W1=span(g,u) forbid g=0,u=0, and W2=span(g,v) forbid g=1,v=0. Set current H=span(g). Each plane is hit and external, and the projection condition into this one-dimensional H is trivially feasible. But the two external guard requirements demand O and A, respectively, on the same g axis. This is a literal two-type infeasible tag core. Branch internalizing W1 gives H'=span(g,u); choose its basis tags g=A,u=O, and complement v=X. Internal W1 is preserved (g opposite guard capacity2, u strong capacity0); still external W2 has g strong A and residual X. Thus the branch succeeds. The intersection of the two literal row relations is full affine hull: with bit order g,u,v, its four words are {2,5,6,7}, whose differences from 2 are 7,4,5 independent. The rank increment resolved a tag conflict, not a hidden affine target equality.

### Linear projection core internalization

Use normals g1,g2,u and current H=span(g1,g2). Let W1=span(g1,u) forbid g1=1,u=1; let W2=span(g1,u+g2) forbid g1=1,u+g2=1. Both external guard requirements agree (strong A on g1). However their projection constraints to H require the second H component alpha2(u)=0 from W1 and alpha2(u+g2)=0 from W2; pi|H=id gives alpha2(g2)=1, so the latter says alpha2(u)=1. Thus the linear core consists of those two rows. Internalizing either adds u modulo H, giving the full three-dimensional space. The basis (g1,g2,u) tagged (A,X,X) preserves both: first by strong guard and single X, second by strong guard and parity on two X axes. The structural node may have dimension larger than its final non-X rank; this is allowed and illustrates why H is a search subspace, not a promise that all its basis tags are non-X. No claim this particular H is the minimum-rank node of the whole search.

### Restriction difference axis

Take comparator basis g,h,k with all three tags A, and one row plane W=span(g,h+k) forbidding g=1 and h+k=1. Conditional residual allowed parity is equality h+k=0, preserved by A on both h,k. Restrict to H=span(g,h+k) ⊂ H* (the whole comparator span). Axes h,k lie outside H with identical nonzero residue. The restriction construction uses g and difference h+k as H basis, keeps g=A and sets the new difference axis to X; the binary forbidden row is preserved. This exhibits the actual parity-fiber mechanism, even though this small example may also admit other valid tags on the difference axis. It does not assert an arbitrary projection of a row relation is preserved.

The companion JS checks all three finite factor examples exactly on their fixed small Boolean phase spaces, including the common words/rank of the tag-core control and the projection contradiction. No raw source or external system operation was run.

## 7. Limits

The connected easy-YES boundary from the preceding addendum exhibits minimum non-X dimension t on one connected normal-matroid component of dimension 2t. Thus no generic small k follows from this improved search. Also exact projection feasibility is linear, but its maximum retained-subset version can encode arbitrary binary equation satisfaction (previous abstract MaxLin identity), so no generic short projection core or small paid extension is inferred. The present search uses only exact comparator-preserving rank branching, no unpaid physical owner deletion. Additional pay branches would need explicit actual owner budgets/provenance and separate analysis.

This is a stronger measured basis acquisition theorem, not a universal highgirth solver, NP inclusion, or a proof that arbitrary projection optimization is easy.

**Peer:** Graph independently reviewed the restriction lemma, pair-difference independence and internal parity-preservation mechanism, preservation of original guard axes/signs, external comparator retraction, and core branching over identical requirement representative types. The exact finite controls are companion `B2-native-actual-guided-rank-core-phase-basis-tag-projection-conflict-restriction-fixed-logical-replay-NAV-20261228.js` literal truth-table checks. All premises and comparator-only pruning scopes stated above.
