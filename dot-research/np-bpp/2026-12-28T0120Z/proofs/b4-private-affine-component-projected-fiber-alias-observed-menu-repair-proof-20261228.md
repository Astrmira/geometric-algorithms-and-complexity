# Private affine equation components, exact projected 2CNF fibers, and observed-readout menu repair

Pure abstract finite mathematics, B4, 2026-12-28.

This is a conditional repair of the private-syndrome closure in the preceding regional response-bank theorem. It does not assume that a stalled affine fiber is easy, bijunctive, or of globally small rank. There are two complementary exact mechanisms:

* For a consistent local private affine equation system, mechanically factor its coefficient matrix into canonical column-matroid direct-sum components. Inspect the actual projected hard-2CNF fiber of each component, using a bounded affine-nullity or *hard-touched projection rank* menu rather than enumerating its private equation rank. If this projected fiber is bijunctive, the component's entire affine condition can be replaced by its actual necessary pins and signed aliases. More generally add only the proved necessary pins/aliases. A measured strong affine conditioning can split nonbijunctive components into actual alias charts.
* If affine-to-2CNF absorption still fails, retain exact projected affine response menus on all actual hard-clause readouts plus the actual label contribution. Eliminate hidden affine coordinates by Gaussian backfill. Feed these menus to a verified region/block interaction tree decomposition. This does not need an exponential enumeration of the full private rank, full block nullity, or global label rank when the measured observed-readout ranks and interfaces are small.

Both mechanisms have strict positive connected examples even at growing private rank and nullity. We also give a six-bit minimal-size disjoint-two-factor obstruction to inferring global consistency from independent projected local fibers. No generic parameter bound or broader complexity inclusion is asserted.

## 1. Setting and exact prerequisite

A nonempty local domain D is specified by an actual hard 2CNF. As in the earlier private-syndrome theorem, substitute its mechanically acquired fixed bits and signed alias classes, preserving every actual original Boolean bit as a known constant or one (possibly complemented) representative bit. The remaining d Boolean coordinates have full GF(2) affine hull: the original 2CNF singleton/pair pin tests determine all constants and signed aliases, and after quotienting any two feasible words can be connected by single-bit flips along the acyclic induced implication graph of their changed target literals. Thus a coordinate difference of every free variable is realized and the affine hull is full. This fact was independently audited in the preceding theorem. Use the actual remapped 2CNF clauses; no fictitious local assignments.

The local private affine system is

    L = {y in F_2^d : M y = c}.                              (1)

Here M,c may be any specified finite affine equations for the local chart. In the important regional use D_i has actual local affine label map t_i + A_i y_i, W_i = im A_i, global target b and b' = b + sum t_i. Then its necessary private system is exactly

    A_i y_i + b' ∈ W_{-i} = sum_{j≠i} W_j.                  (2)

A basis of the annihilator of W_{-i} produces M_i,c_i in (1). Every actual globally feasible target word must satisfy this system. Inconsistency of necessary (1) proves infeasibility in this use; otherwise it is not by itself sufficient. If the weight-1/2 rowspace consequence closure of the preceding theorem stalls, the methods below are still available. They take the current actual reduced variables and actual internal/exterior literals, not a guessed reference.

For a fixed local system (1) all equations are over F_2; inputs, coordinates and row maps are finite. We never confuse the affine hull of an actual menu with its set of attainable Boolean words. In the regional application, all private-equation edits must preserve every original target word; the proofs below give this exactly.

## 2. Canonical direct-sum equation components

First test consistency of M y=c. If inconsistent, there are no affine words. Otherwise let r=rank M, choose any actual independent column basis J (r columns), and perform row elimination (discard only redundant zero equations with zero RHS) so that in the basis-column order the coefficient matrix is [I | C]. Its RHS is the correspondingly transformed c'. Build the finite bipartite fundamental graph on actual coordinate indices: a basis coordinate j and a nonbasis coordinate v are adjacent iff C_{jv}=1. Include isolated coordinates (including zero columns). Let B be its connected components.

Every transformed row indexed by a basis coordinate j uses only coordinates in its component B. Hence (1) is exactly the direct product of the local affine systems

    L_B = { y_B : M_B y_B = c'_B},   L = product_B L_B.       (3)

The rows M_B are the corresponding basis rows restricted to B. Each block's affine dimension is d_B = |B| − |J∩B|. We can mechanically compute an actual affine point and a kernel basis for each block by elimination.

The partition is canonical: it is the finest partition of actual coordinates on which the affine system factors as a product. To see this, the homogeneous rowspace orthogonal to the homogeneous kernel of a product of coordinate-block subspaces is the direct sum of rowspaces supported on the respective blocks. Any rowspace factorization across a partition therefore splits each normalized row indexed by j into components supported on the partition parts. In the normalized rowspace, the restriction of a rowspace vector to J determines it uniquely (the row matrix is [I|C]). Only the part containing j can have a nonzero restriction to J in this splitting; every other part has zero restriction, and hence is zero. Thus the normalized row is entirely supported on the part containing j. Every fundamental graph edge lies within a part. Consequently every connected component lies entirely inside some such part, proving minimality of (3). Conversely the graph components do yield a factorization as already proved. For a consistent affine system the homogeneous factorization is equivalent to the affine product by translating by any actual affine word. This also treats zero columns (a free coordinate not present in any equation) and isolated basis columns (a uniquely pinned coordinate).

This is the classical binary column-matroid direct-sum acquisition by a fundamental graph, here used for actual private affine equations. It is basis-independent by the finest-factorization argument; no unverified occurrence partition or low rank assumption.

More generally one can use any verified equation-support cover B_j (not necessarily disjoint) in which the conjunction of specified affine systems supported on these sets is exactly equivalent to (1). For example test equality of augmented consistent rowspaces. The absorption argument in Section 3 is valid separately on each such supported subsystem. The exact independent menu product of Section 5, however, uses a true disjoint direct-sum factorization (or another independently verified compatible overlap scheme), not an arbitrary cover.

## 3. Actual projected local fibers and precise absorption criterion

For a component B define its true projected hard domain

    P_B = π_B D,

the actual projection of all internally feasible 2CNF words. The actual projected affine-conditioned fiber is

    F_B = P_B ∩ L_B.                                         (4)

The formula defining P_B need not be materialized. Feasibility of a prescribed pattern on B is an ordinary 2SAT pin test on the current full local D. P_B is itself 2CNF definable: existentially eliminate other bits by resolving clauses on the eliminated literal (resolvents have at most two literals, including possible units; this is an exact elimination). Equivalently, use closure of 2CNF relations under projection. The fact is only conceptual here; all concrete menu tests below use real full-local pin feasibility.

If F_B is empty, there is no word of D obeying the full private system, since such a word would restrict to F_B. If nonempty, compute the collection E_B of **all pins and signed aliases true throughout F_B** on its actual B coordinates. These equations are necessary for every word in D satisfying L_B, even before considering other affine components. Add their ordinary 2CNF encodings to D; this is a safe restriction for the original simultaneous affine/private conditions.

Exact local absorption is characterized as follows:

    F_B is 2CNF-definable
      iff  D ∩ L_B = D ∩ E_B.                               (5)

If F_B is bijunctive, its entire GF(2) affine hull is the affine space defined by its pins and signed aliases (by the full affine-hull lemma after quotienting in Section 1). This hull lies in L_B, since F_B⊆L_B. Hence any actual D-word obeying E_B also obeys L_B. Conversely any D-word obeying L_B has B pattern in F_B and obeys E_B. This proves the forward direction. For the reverse, if equality holds, F_B is the projection onto B of the 2CNF domain D∩E_B, hence is 2CNF-definable. Empty fibers are handled separately by contradiction.

Thus E_B can replace the whole factor equation system L_B relative to the current D exactly when (5) holds. Once E_B is known, we can mechanically test this equality without searching any nontrivial affine fiber: compute the exact affine hull of the nonempty hard 2CNF D∩E_B using its own actual pins/aliases, and test algebraically that every equation of L_B is valid on this hull (view each coefficient as zero outside B). D∩E_B is nonempty because a member of F_B has an extension in D; the usual empty-domain convention is also safe. Universal validity on the affine hull is equivalent to universal validity on the actual words. This is a polynomial verification of (5), as well as an exact 2CNF encoding when successful.

The characterization does not require that E_B be extracted efficiently in general. The next two local menus are sufficient finite exact acquisition methods with measured bounds. They yield actual F_B or its exact affine hull, not merely a superset.

### 3.1. Affine nullity enumeration

Enumerate the 2^{d_B} affine words in L_B using its actual Gaussian basis. For each, ask whether the full internal 2CNF D permits these B pins. Keep exactly those whose pin query succeeds (and if desired a genuine extension witness). This is precisely F_B. Test all unary and pair states to extract E_B, then use (5). This is exponential only in the measured local affine **nullity**, not in the private equation rank. It never enumerates all private syndrome assignments across the full region. If many blocks separately have small nullity, the total number of local tests is the sum of their 2^{d_B}, not their product.

### 3.2. Smaller hard-touched active-readout menu and exact affine union

Let S_B contain every coordinate of B that occurs in any actual internal hard clause of the current local D. Constants/aliases are already substituted in that formula. A syntactic occurrence set is enough; redundant clause removal is not required. One may include extra coordinates. Bits in B outside S_B literally do not affect any local hard clause. Therefore any two B patterns agreeing on S_B have the same extendability to D: take an extension of one, hold every coordinate outside B and every S_B coordinate fixed, and freely replace the other B bits.

Let K_B = ker M_B be the homogeneous affine block kernel. Set

    η_B = dim π_{S_B} K_B.

The actual image π_{S_B} L_B is an affine subspace with exactly 2^{η_B} patterns. Enumerate these by projecting a Gaussian basis, and for each pattern s test ordinary 2SAT feasibility of D with only these S_B pins. Let T_B be the successful patterns. Then we have the **exact** representation

    F_B = union_{s∈T_B} {y_B∈L_B : y_{S_B}=s}.               (6)

For the forward direction an actual member of F_B supplies a successful pin pattern. In the reverse direction, take any actual affine preimage y_B of a successful s, and take a genuine D extension of s. Replacing its B-outside-S_B bits by those of y_B affects no local clause. Hence y_B has an actual D extension. Crucially, this proof uses the actual hard-clause occurrence set; an arbitrary small projection would not have this property.

All the nonempty affine fibers in (6) have the same homogeneous kernel

    K'_B = {u∈K_B : u_{S_B}=0}.

Choose one actual affine preimage of each successful s. Their differences from any fixed chosen preimage, together with a basis of K'_B, generate the exact affine hull of F_B, since each fiber is its base point plus the common kernel. Thus Gaussian elimination computes every universal pin and signed alias E_B from this union, without listing the exponentially many hidden affine words. Specifically, a one-bit or two-bit coefficient vector is an equation of the hull iff it annihilates the displayed direction space, and its RHS is evaluated on the chosen base point. All actual pair-menu feasibility tests could alternatively be performed as affine intersections on these actual fibers. Apply the exact absorption test (5).

This acquisition costs a polynomial factor times 2^{η_B}, where η_B≤d_B, regardless of the count of actual words in the affine block. It may be much smaller than 2^{d_B}. If every pattern fails the actual 2SAT pin test, F_B is empty. If the nonempty fiber is not bijunctive, add only its actual necessary pins/aliases; do not declare the remaining equations absorbed.

One can also replace L_B by aff(F_B) as a *local affine tightening*: because F_B ⊆ aff(F_B) ⊆ L_B, the intersection of the latter space with P_B is still exactly F_B. The affine system may remain nonbijunctive, so this is not an assertion of a new 2CNF chart. The main theorem needs only the pin/alias consequences and the exact absorbed-factor criterion.

### 3.3. Simultaneous absorption and iteration

Suppose several components B have passed (5); include their E_B in D and remove the corresponding affine factors. For any local word of the original D each such factor condition is equivalent to its own E_B, by (5). Therefore the simultaneous conjunction of the replacements with all unabsorbed factors is exactly equivalent to the original D∩L. No independent choice of local extensions is being glued. This argument works also for the verified overlapping support cover mentioned in Section 2, since each replacement equivalence is relative to the same actual D.

Even if some factor is nonbijunctive, adding its proved necessary pins/aliases preserves D∩L. Recompute the genuine local 2CNF quotient and transform the remaining affine equations by its actual constants/signs; factorize the new affine system and repeat if useful. A genuinely new unit or pair equality is nontrivial in the current full affine quotient and strictly reduces that quotient's dimension, unless contradiction is detected. There are finitely many such strict reductions (at most the original number of bits). The measured local menu costs can be accounted at each pass. Recompute the regional private systems if the local label spans change; all newly derived private equations remain necessary for every original global target. A successful absorption of all current factors (or equivalently, the test that the remaining private equations are identically valid on the retained actual local 2CNF hull) gives the private-system exhaustion needed in the previous response-bank rank bound. Partial progress followed by residual nonbijunctive factors does not.

The following strict example is important: even if every individual F_B is nonempty, there may be no common local word satisfying all affine factors and D. The theorem asserts a conjunction of exact *equivalences* for absorbed factors, not independent feasibility or independent merging of arbitrary local witnesses.

## 4. Exact measured strong affine conditioning

There is a simple algebraic condition for conditioning a nonabsorbed affine factor so that *every* resulting nonempty affine slice is itself pins/aliases, before any hard 2CNF tests.

For a consistent affine block L_B=y^0+K_B, let its coordinate linear forms ℓ_v on K_B be the restrictions of the actual coordinate readouts (use a fixed Gaussian basis of K_B). They span K_B*. Fix a list of readouts P consisting of actual coordinate bits and/or XORs of two actual coordinate bits. Conditioning an actual bit is a unit pin; conditioning such an actual two-bit XOR is a signed alias. Let U be the linear span of their homogeneous restrictions on K_B (actual constants in values are tracked separately), u=dim U. The map P has exactly 2^u consistent actual value patterns on L_B; acquire and enumerate its affine image by elimination instead of all formal P assignments.

The homogeneous kernel of each consistent P-slice is V=K_B ∩ U^perp, independent of the conditioned values. Its actual coordinate restrictions are the images of ℓ_v in K_B*/U≅V*. Remove zero images (fixed coordinates within that slice) and identify equal nonzero images (signed aliases, with offset determined by one actual affine basepoint of the slice). Let G be the set of distinct nonzero residual forms. They span V*.

**Uniform exact criterion.** All nonempty affine P-slices of L_B are genuine 2CNF charts if and only if G is linearly independent, equivalently |G|=dim V.

Proof: if G is independent and spans, its values freely range over the full Boolean cube of size 2^{dim V}. All other actual coordinates are constants or signed copies of those values; therefore the entire affine slice is exactly the pins/aliases chart determined by them. Conversely, if a slice is 2CNF, the affine hull lemma on its own constants/aliases quotient proves that the remaining canonical free readout values must have full affine hull. Since these values already form a linear-affine image of V with distinct nonzero homogeneous forms, the rank of their space is dim V. Full affine hull requires |G|=dim V, i.e. independence. This condition depends only on the kernel, not on the chosen consistent value pattern. It is mechanically tested by binary elimination.

Consequently for any supplied P satisfying the criterion, branch only on its 2^u actual affine patterns. In each branch the entire affine block can be written as true signed aliases and pins using an actual affine basepoint; conjoin these with D and all other retained conditions. The resulting domain is 2CNF on these block coordinates plus the original hard domain (any other unabsorbed affine factors remain as such). Ordinary 2SAT then tests any branch whose all residual factors have been absorbed. Branches with contradictions are rejected; no arbitrary affine completion is treated as a hard-feasible word. Taking enough independent actual coordinate readouts to determine every affine word (u=d_B) is always a valid, possibly expensive choice. A much smaller u may suffice, as in Section 6.1.

If designated P_B banks are used in several nonabsorbed disjoint blocks, enumeration gives a union of at most 2^{sum_B u_B} exact charts after those blocks are conditioned and the others absorbed. This is a **measured** conditional bound; it is not efficient merely because each u_B is individually small when there are many blocks. With additional regional decomposition one can avoid the product under the graph-width conditions of Section 5 instead. A more general actual branch-dependent acquisition can test (5) after conditioning a small supplied P and even succeed when the uniform affine criterion fails: the hard domain may remove enough patterns. It must test every nonempty candidate branch or otherwise provide an exact cover; a single lucky branch is not a repair of the whole fiber.

The criterion also explains a structural limitation. If the residual distinct normal set has a dependent simple circuit, a successful extra readout span must identify at least two of those circuit forms or send one to zero; otherwise their same nontrivial relation survives among distinct nonzero residual forms. Thus pinning or aliasing readouts must change this actual form dependence. There is no generic bound on how many such directions are needed.

## 5. Bypass private 2CNF absorption by exact affine observed-readout response menus

The previous sections try to recover a pure hard 2CNF chart for use in a dominated bank. This section instead gives an exact finite *nonbijunctive* menu backend; even if all private absorption stalls, it may be useful.

Return to the regional problem of (2). For every i choose its actual current 2CNF quotient (fixed/signed-alias bits truly substituted), compute its necessary private affine system, and test consistency. If inconsistent, no original feasible target word. Otherwise factor it by Section 2 into disjoint private affine blocks ℒ_{iB}. An original global feasible target word belongs to the direct product of these affine systems in the corresponding quotient. Do not drop the original hard constraints.

For a block B of region i, take S_{iB} to contain every quotient coordinate in B used by any actual internal or exterior hard clause (after actual substitution). Thus a clause either uses a constant or observes a specified coordinate bit (possibly negated). Include the normalized actual label map A_{iB} y_B as another readout. Define

    ρ_{iB}(y_B) = ( y_{S_{iB}}, A_{iB} y_B ),
    κ_{iB} = dim ρ_{iB}(ker M_{iB}).                    (7)

This includes every Boolean hard readout and the whole actual vector contribution, not just its individual rank counts. The image of the block affine fiber is exactly an affine space of size 2^{κ_{iB}}. Mechanically enumerate its image points using projected Gaussian directions, and for each choose an actual affine preimage by solving the original block linear equations with these observed values. If desired discard menu states violating actual hard clauses entirely contained in that block; every such clause is determined by observed coordinate bits. Always retain the actual backfill. Zero-dimensional image gives a single affine response. No unobserved affine direction needs to be enumerated.

For every original feasible target word, replace every block word by its candidate with the same observed readouts (7). All actual clause literals and every actual block label contribution are unchanged. In particular, even when both sides of a crossing clause are replaced simultaneously, the original true clause stays true. Every private affine block equation remains satisfied by its actual affine preimage. Conversely any compatible collection of these actual representatives that obeys every original hard clause and the exact target vector is an original feasible global word. This proves exact feasibility preservation.

For a minimization objective this replacement only preserves the minimum if the objective is constant on each observed-readout fiber (e.g. a supplied cost depending only on (7)), or an exact fiber minimum and its actual backfill have independently been acquired. If the objective may depend arbitrarily on hidden affine variables, no fiber optimization claim is made. This is distinct from the monotone-dominating bank cost condition in the preceding theorem.

### 5.1. The low label-rank consequence holds without exhaustion

Let V_{iB}=A_{iB}(ker M_{iB}) be the actual block label difference space. Extend any block kernel direction by zero on all other blocks of region i. This is a true homogeneous direction in the product private affine system (3), hence in the kernel of the private equations (2). Its label change lies in W_{-i}. It also lies in W_i, since it is an actual image of the current free-label map A_i. Therefore

    V_{iB} ⊆ W_i ∩ W_{-i}
             ⊆ U_i ∩ sum_{j≠i} U_j,                       (8)

where U_j is the earlier initial local exact affine label space before any safe pins/aliases. The last inclusion uses monotone shrinking of the actual local 2CNF hulls. Consequently, writing λ_i^0 for the dimension of the initial singleton cut intersection and α_{iB}=dim π_{S_{iB}} ker M_{iB}, the stacked readout rank in (7) satisfies

    κ_{iB} ≤ α_{iB} + dim V_{iB} ≤ α_{iB} + λ_i^0.       (9)

This is the key distinction: the private affine equations have eliminated nonshared label variations for each actual affine block, whether or not the surviving affine fiber is representable by 2CNF. The measurement of α_{iB} accounts for actual hard variables that still need to be observed. Equation (9) is an upper bound, not a claim that every possible combination of bit-readout values and label values exists independently (the menu uses their exact joint affine image).

### 5.2. Refined interaction graph and target-filtered composition

Refine the region partition into the disjoint affine blocks of all retained private systems. Original hard clauses inside a block give local candidate tests, clauses between different blocks give actual pair compatibility, whether the two blocks came from the same original region or different regions. In particular, internal hard clauses crossing a private factor boundary must not be omitted. Construct the actual refined interaction graph with these actual edges. Constants can be checked by their backfilled values; no assumption of an independent source choice.

For each affine block choose an arbitrary actual affine basepoint (not required to satisfy the hard clauses), write its actual normalized label contribution as constant + vector in V_{iB}, and adjust the global b' by the sum of these constants. The affine difference space V_{iB} may safely overestimate the label differences of the menu after filtering internal clauses; it always contains them. A target filter using it is a necessary condition and cannot incorrectly prune a true compatible assignment.

Given a verified tree decomposition of the refined graph, apply the actual-candidate, target-conditioned syndrome DP from the preceding regional composition theorem. Its interface does not require that a local candidate bank consists of 2CNF words generated by minimal-upset rules: it requires actual candidates, actual pair compatibility, and actual label vectors. These have just been proved. In a nice decomposition bag X, let U be the already forgotten blocks, O the outside blocks, and let z_X be the sum of the known bag candidate label vectors. If the adjusted target is b'', the forgotten syndrome z must lie in the exact necessary affine set

    z ∈ V_U ∩ (b'' + z_X + V_O),   V_T = sum_{j∈T} V_j.    (10)

Its dimension per fixed bag choice is dim(V_U∩V_O). The introduce/forget/join transitions retain actual candidates, accumulate labels/costs once on forget, and join compatible equal bag choices; use the original true clauses. For clarity, the target filter remains safe even if some V_T is a relaxed affine hull: every retained witness for a parent key plus its hypothetical exterior vector in V_O gives the child a hypothetical exterior vector after adding the known omitted candidates' genuine label contributions. Hence child filtering cannot lose a necessary partial witness. Conversely every constructed witness satisfies its actual subtree clauses. At empty root the target is exact, so full Gaussian block backfill yields an original global feasible word. The earlier full proof of this DP gives exact feasibility and the stated cost condition without needing independent symbols in bag regions.

With refined width t, w the maximum measured intersection dimension in (10), and κ=max κ_{iB}, the runtime is bounded by a polynomial input/decomposition factor times

    sum_{i,B} 2^{κ_{iB}} + 2^{(t+1)κ+2w}.             (11)

Indeed the actual candidate count per block is at most 2^κ, bag candidate tuples are not squared at joins, and each fixed tuple has at most 2^w syndrome entries per child. Explicit original label vectors and Gaussian preimages have polynomial bit complexity. This can avoid global exponential syndrome enumeration under verified rank/width bounds. It does not assume the refined graph preserves the original region graph's width; internal clauses can form a new dense interface. These graph and rank bounds must be actually measured.

There is also a legitimate hybrid: keep an original regional dominating bank on an exhausted region, and use exact affine menus in a nonabsorbed region. Any true global solution can undergo these replacements together, since the latter preserve all hard literal values exactly, while the former preserve every originally true crossing literal and their actual label contributions. The refined interaction graph is again the actual resulting graph, and its bag candidates are handled by the same DP. For costs, each kind of bank/menu needs its own proved cost-preserving condition. No arbitrary product of independent local affine and hard-feasible optima is taken.

## 6. Strict controls and limitations

### 6.1. One connected private affine block, unbounded rank/nullity, four active states

For h≥1, the actual coordinates are a,b,c and pairs z_j,w_j for j=1,...,h. Their private equations are

    a+b+c=1,
    z_j+w_j+a+b=0   (each j).                               (12)

The rank is h+1: the actual columns c,z_1,...,z_h are the standard independent basis of equation coordinates. The nonbasis columns a,b both have ones on all basis rows, and w_j has one on row j. Thus the fundamental graph is one connected component. The affine nullity is (3+2h)−(h+1)=h+2.

There is no nonzero unit or pair coefficient vector in this rowspace. A row combination with coefficient ε∈{0,1} on the first row, and k selected pair rows, has weight

    2[(ε+k) mod 2] + ε + 2k.

For ε=1,k=0 it is 3; for k≥1 it is at least 3 (or at least 4 if ε=0), and for ε=k=0 it is zero. Therefore the simple private linear unit/pair closure stalls.

Now add the actual hard 2CNF chain a≤b≤c and no hard clauses involving any z_j,w_j. It has no fixed bits or signed aliases initially. There are four possible parity-odd active (a,b,c) patterns in (12), regardless of h. Of them, exactly 001 and 111 extend to the hard chain. Both have a=b and c=1, so each pair equation in (12) becomes z_j=w_j. Conversely these pins/aliases automatically satisfy the whole private system and the chain. Thus the entire actual projected fiber of this connected private block is exactly

    c=1, a=b, z_j=w_j (all j),

with 2^{h+1} words. The hard-touched active rank η_B=2; four actual 2SAT pin tests acquire this affine union and exact absorption, even though the private rank h+1 and affine nullity h+2 are arbitrarily large. This is a genuine positive beyond component size or private-rank enumeration.

Remove the hard chain, leaving all coordinates initially free. The same private system (12) is not 2CNF: for the three onehot active patterns choose z_j=0,w_j=a+b. Their majority has a=b=c=0, violating the first row. Its true affine hull is itself, with no nontrivial pins/aliases. Thus a single affine-component description (even one affine coset with no hard-touched coordinates) by itself does not imply bijunctivity. This is a strict nonabsorption control.

However one actual conditioning bit c suffices for the uniform criterion of Section 4. Fixing c=d gives a+b=1+d and z_j+w_j=1+d for every j, all signed aliases with no other affine condition. Both branches are nonempty affine charts, no matter how large h is. The affine pin rank is one, not h+1. If the chain is restored, the c=0 branch is hard-infeasible and the c=1 branch is exactly the preceding chart. This is a measured strong affine conditioning and correct complete branch handling, not a single guessed successful branch.

### 6.2. Minimal-size disjoint-two-private-factor obstruction

Let B={a1,a2,a3}, C={b1,b2,b3}, each with odd parity 1. Add only the actual hard 2CNF crossing clauses (not a_i or not b_j) for all nine pairs. Both actual projections of the full hard domain onto one triple are the full cube: set the other triple all zero. Thus their projected private fibers F_B,F_C each have four odd-parity words. Yet simultaneously satisfying both odd parity requirements forces at least one a and at least one b to be 1 and violates a crossing clause. The global local private fiber is empty.

Keep instead eight of these clauses, omitting only (i,j)=(1,1). Again both hard projections are full cubes and both individual projected odd fibers are nonbijunctive with no pins/aliases. But the simultaneous private fiber is now exactly one word: since each triple must have a nonempty selected support, their two supports' Cartesian product must be a subset of {(1,1)}, so a1=b1=1 and all others zero. Thus independent projected private-fiber recognition can fail to absorb either factor even though the true simultaneous fiber is bijunctive (indeed a singleton). It cannot conclude either feasibility or nonbijunctivity of the complete constrained local domain from the independent factor answers.

The six coordinates are smallest for this particular obstruction type with two disjoint nontrivial private factors stalling the unit/pair linear test (each needs a rowspace vector of support at least three). Even though each affine factor is small, actual cross-block hard constraints matter. Section 3 proves exact simultaneous absorption only when each replaced factor has its full equivalence (5); Section 5 explicitly retains every cross-factor clause when using menus.

### 6.3. Growing unabsorbed private-affine path solved by small observed menus

Take m≥2 actual regions forming a path, each a copy of (12) with h≥1 (fresh coordinates). There are no internal hard clauses. Use a unique independent label u_{i0} for the first private row of each region i and u_{ij} for each pair row. Assign each actual region coordinate its column vector in (12) on these unique private label positions. For each adjacent path-edge i--i+1 introduce one independent shared label e_i and add it to the column of c_i and to the column of a_{i+1}. The actual global label target has u_{i0}=1, u_{ij}=0, e_i=1 for every such coordinate. The actual exterior hard clause on each path edge is (not c_i or not a_{i+1}). All variables and all clauses are proper as specified.

The initial local label span has the private h+1-dimensional space plus its one or two incident edge coordinates: e_{i-1} if present is the sum of the a_i and b_i columns; e_i if present is the sum of the c_i,b_i,z_{i1},...,z_{ih} columns. (Each of these sums cancels all private coordinates.) Every e_i lies in the spans on both incident regions. Each private coordinate family appears only in its own region. Thus the actual private system (2) is exactly (12) independently in each region; no linear cross condition on edge coordinates is private. The initial global rank is m(h+1)+m−1. Affine absorption stalls in every region: the private factor is connected, with no weight-1/2 consequence, and is not 2CNF for its full local hard cube, as already proved. Neither local full affine nullity nor original private rank is small if h grows.

Use Section 5 instead. For an interior region the only hard-observed bits are a_i,c_i and its only varying normalized label directions are exactly their incident shared edge labels (all private values are fixed). Thus its exact joint readout menu has rank 2 and exactly four states. At end regions it has rank 1 and two states (unobserved far-end coordinate contributes no varying label). Every state has a Gaussian preimage: choose any missing a,c bit if absent, use b=1+a+c and choose each z_j free with w_j=a+b+z_j. Original edge target e_i=1 requires c_i+a_{i+1}=1, whose crossing clause is then true. The observed menu choices across each edge may be selected in either of the two opposite states freely; there are 2^{m−1} distinct global compatible observed-menu choices. For each such choice the two unobserved far-end bits are free and there are h free z bits in each region. Thus there are exactly

    2^{m−1+2+mh} = 2^{m(h+1)+1}

original actual feasible target words.

The refined graph is still the width-one actual path (one connected private block per region). Its label difference spaces after imposing private equations consist only of the incident shared edge coordinates. In the usual introduce-next/forget-previous path decomposition, the forgotten vertices form a prefix, the unknown outside vertices a suffix, and the current actual bag separates them. An edge label cannot occur in both the forgotten prefix and unknown exterior suffix. Therefore every intersection dimension in (10) is zero. The exact DP has at most four candidates per region and constant-sized bags, with no global syndrome enumeration, even when m,h grow. For instance m=128,h=64 has initial rank 8447, individual private rank 65, affine nullity 66, unabsorbed local affine factors, observed rank ≤2 and zero filtered intersection width. These are analytic consequences of the given actual construction, not a large randomized stock run. The carrier is intentionally structured; no generic low observed-readout rank is asserted.

### 6.4. Other precise scope limitations

If every variable of a block appears in actual hard clauses, then the observed coordinate readout part has rank equal to its entire affine nullity. The active-readout method does not reduce that enumeration. If private blocks interact through arbitrary dense hard clauses, the refined graph can have large width even when each local affine image menu is tiny. If many blocks need conditioning, the exact chart cover of Section 4 can be exponentially large in their total conditioned rank. These are measured representation/algorithm conditions, not a complexity lower bound for every other method.

## 7. Fixed independent finite controls

Frozen files:
- b4-private-affine-component-observed-fiber-control-20261228-replay.js
- b4-private-affine-component-observed-fiber-control-20261228-result.json

The replay is a finite dependency-free JavaScript function; its independent small-instance checks deliberately enumerate actual words/linear spans rather than implement an asymptotic external solver. Fixed seed 0x9a43c12f.

First 512 tiny actual consistent affine+2CNF cases (2–5 coordinates). The replay row-reduces actual coefficient matrices, constructs the fundamental graph, compares the independent block product with the original full affine table, and tests every coordinate bipartition for exact factorization versus containment of the computed graph components. It constructs exact hard-touched projection unions by actual pin extendability, compares to direct projected D∩L_B, extracts pins/aliases and compares (5) to the independently formed full unary/pair hull. It checks simultaneous local consequences and all-absorbed cases against the exact original D∩L word list. On each component it verifies uniform affine conditioning by actual readout-fiber enumeration, independently constructing every fiber's full pair hull. There are 1414 components, 7516 coordinate-cut minimality comparisons, 2160 active-projection pin tests, 2356 affine words checked for exact projection unions, 1326 nonempty bijunctive projected fibers, 31 nonempty nonbijunctive fibers and 57 empty factors; 428 full all-factor absorption cases. 3741 actual local domain words checked. 5801 uniform conditioning tests (5685 yes,116 no) covering 12799 actual fibers, with no mismatch.

Second, 256 fixed small regional cases (2–3 regions,2–4 original bits each) with actual hard local and crossing binary clauses, arbitrary five-bit labels. The replay forms actual signed-alias quotients, computes each exact private affine system via the exterior label span, factors its coefficient matrix, constructs exact observed-hard-bit+label menu classes with actual representatives. It checks each block label difference space against the actual original cut intersection and rank bound (9). It compares global feasibility by direct original words versus actual product menu selections with original hard clauses/label target, and explicitly replaces every original globally feasible word by its actual same-readout backfill. Results: 150 globally feasible cases,45 certified necessary affine contradictions,211 exact global comparisons,1053 actual menus/cut-rank checks,1701 observed menu states from1711 affine block words,8 strict menu compressions,319 original globally feasible words and319 actual simultaneous replacement checks. No mismatch. This finite menu stage uses exhaustive product comparison, not a new performance benchmark for the previously audited tree DP.

The additional analytic control (12) is checked for h=1..6: actual connected private rank h+1, no unit/pair equations, affine nullity h+2, four active states, exact chain fiber 2^{h+1} words and uniform c-pin rank one. The direct two-factor six-bit controls yield respectively zero and one true simultaneous word while both independent projected odd fibers have four words. For all m=2..4,h=1..3 in the path carrier, the replay enumerates each actual private-affine block's word menu and directly combines compatible edge choices with actual multiplicities: all nine counts equal 2^{m(h+1)+1} words and 2^{m−1} observed choices, with at most four states per block. The full larger carrier statement is proved analytically, not extrapolated from this finite suite.

All results are scoped to the described exact equations, actual hard clauses, and verified measured rank/width/conditioning parameters. No generic solver inclusion or unrestricted complexity assertion.
