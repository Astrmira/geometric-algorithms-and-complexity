# An actual E7 Delaunay orthogonality NO carrier obstructing scalar dual residue frames and ternary integral lattice closure

**Scope and result.** A fixed actual proper distinct connected positive cubic native inventory with 945 rows and materials is NO (no binary exact-one word), has an exact integer solution, yet every finite **scalar** dual-residue affine secant/PSD-frame certificate on the original integer affine chart has lower bound at most the exact-target radius. Stronger: a genuine affine integer evaluation sublattice is preserved by arbitrary finite sequences of the exact arity≤3 integer Boolean lattice-hull closure and TIGHT scalar affine residue frame refinements (adjacent-readout virtual Boolean definitions, unique nearest pins and PSD-zero affine equalities). On every such chart the same projected moment obstruction prevents a positive binary-excess lower. Thus these particular verified affine/congruence/dual tools, even combined, do not automatically decide this actual NO. Not a lower bound against joint-profile dual frames, broader local arity, Boolean nonlinear inference, branching/pinning alternatives, paid slack enumeration, arbitrary higher moment systems, or general algorithms. The physical carrier has short cycles, not target high-Berge-girth B2. A connected growing fixed-gap version follows using earlier independently audited (3,2)-expansion cloud proof; no new large lift run.

Mathematical connection: explicit E7 lattice hole (56 translated Delaunay vertices), the 27-point / 45 triple orthogonality incidence (related to the classical Schläfli configuration of cubic-surface lines), and hypermetric-type integer secant inequalities. For historical primary context, Mathieu Dutour and Michel Deza, “The hypermetric cone on seven vertices,” arXiv:math/0108177, https://arxiv.org/abs/math/0108177; Michel Deza and Mathieu Dutour Sikirić, “The hypermetric cone on 8 vertices and some generalizations,” arXiv:1503.04554, https://arxiv.org/abs/1503.04554 (central hypermetric polytope/Delaunay connection; journal article “The hypermetric cone and polytope on eight vertices and some generalizations”). These classical geometry connections are not claimed novel. All actual coordinates, empty-sphere inequality, no-exact-cover count, physical pseudo moments, and closure persistence below proved directly. No reliance on an opaque Kochen–Specker theorem or generic pseudo moment claim. New combination is this explicit actual cubic obstruction to the specific previously developed scalar dual integer lattice/ternary closure method.

## 1. Explicit lattice and 56-vertex empty sphere

Use orthonormal real coordinates e_1,...,e_8. Define the lattice

    E8 = {z∈Z^8 : Σ z_i even}
           ∪ {z∈(Z+1/2)^8 : Σ z_i even}.

It is an additive lattice: each parity condition is preserved under addition, including addition of two half-integer vectors (now integers), and under negation. Every nonzero point has squared norm≥2. For integer case a vector of squared norm1 would have precisely one ±1, disallowed by even sum; for half-integer case all eight squares at least1/4. Its norm-square-two vectors are exactly integers with two ±1 entries, or all ±1/2 with even #minus (sum even). These two statements follow directly from the sum of squares and parity rule.

Set d=e_7−e_8, Λ=E8∩{z_7+z_8=0} (a rank-seven lattice in this subspace), w0=e_1+d/2, and anchor P1=−2 w0=−2e_1−d in Λ. (Upper-case P1 anchor, not physical material.) For every q∈Λ, q+e_1+e_7 ∈ E8 and has last-pair sum1 so is nonzero. Its perpendicular projection to the Λ real span is q+w0, and the removed orthogonal component (e_7+e_8)/2 has squared norm1/2. Thus

    ||q+w0||² ≥ 3/2,

with equality exactly when q+e1+e7 is an E8 root of norm-square2. Expanding, since ||w0||²=3/2 and P1=−2w0,

    ||q||²−q·P1 ≥0      for ALL q∈Λ.                    (E7-hole)

This is precisely the empty sphere centered P1/2=−w0 with radius squared3/2. It is a genuine lattice statement including all integer combinations, not just pairwise distances.

All roots of E8 with last-pair sum1 are:
- ±e_i+e_7 or ±e_i+e_8, i=1,...,6 (24 roots);
- half-sign vectors on all eight coordinates with last two signs +,+ and even #minus among first six (32 roots).
There are 56. Subtract e1+e7 to get all equality points q of (E7-hole). Equivalently they are w−w0 for 24 weights ±e_i±d/2 and 32 weights (1/2)Σ_{i≤6} ε_i e_i with even #minus, all squared norm3/2. This explains the 56-point centrally symmetric Delaunay polytope. No other equality point exists, by the norm-two classification.

Besides the anchors 0,P1, exactly 27 equality points have norm-square 2 (one-third of ||P1||²=6): dot condition w·w0=1/2 gives one vector from i=1, 10 from i≥2, 16 half-sign weights. Explicit 27 points p are

    P = −d,
    Q_i^σ = −e_1 + σ e_i         i=2,...,6, σ=±1,
    R_ε = −e_1/2 + (1/2)Σ_{i=2}^6 ε_i e_i − d/2,
                    ε∈{±1}^5 with even #minus.

Each is in Λ, norm-square2 and dot with P1 is2. The remaining 27 sphere vertices are their complements P1−p (norm-square4); central symmetry follows also by replacing root weight w with −w. Thus the **entire** equality dictionary is 0, P1, 27 p, 27 P1−p. This completeness matters for new tight scalar virtual readout persistence, below.

## 2. The actual 27-point/45-triple incidence is NO

Index the 27 points as actual base Boolean variables. Contexts (positive exact-one triples) are:

1. P, Q_i^+, Q_i^-  for i=2,...,6 (5 triples).
2. Q_i^σ, R_ε, R_η where ε_i=η_i=−σ and the other four signs of η are negatives of ε. There are 8 eligible even-parity ε for fixed i,σ, and 4 unordered pairs after this flip, hence 10*4=40 contexts.

These are 45 genuine proper distinct triples. Every point in them contributes vector p, with total P1 in each triple, by direct coordinate addition. P occurs5, each Q occurs in one type1 and four type2, each R in exactly one type2 per i hence5. Incidence connected: P connects through all Q; each R joins Q contexts.

Pair orthogonality is exactly co-membership in at least one context, verified directly: P orthogonal to every Q and no R. Two distinct Q have dot1 if i differs, and opposite signs same i give0. Q_i^σ·R_ε=(1+σ ε_i)/2, zero precisely when ε_i=−σ. Two R have dot 2−h/2, h their Hamming distance (even, 2 or4 if distinct), zero iff h=4; they then agree in exactly one coordinate i and the unique type2 context uses Q_i^{-ε_i}. These all complete to the listed triples; no other orthogonal pair. In fact any three pairwise orthogonal p have sum P1 by norm and dot: their sum norm²6 and dot P1=6, so difference norm²0. Pair co-occurrence has unique context.

If a Boolean assignment has exactly one selected point per context, incidence count forces selected count45/5=9. Selected points pairwise nonorthogonal, since any orthogonal pair shares an actual context. The maximum possible size of such a compatible family is ≤6 by elementary enumeration of types:

* If P selected, no Q. Among chosen R, pairwise Hamming distances≤2. Translate signs by one selected R (even parity preserved) to include all-plus (empty minus-support). All other minus-supports are size2 and must pairwise intersect, since disjoint 2-sets distance4 forbidden. Intersecting 2-subsets of a five-element set have size≤4: if they share common element, at most4; otherwise choose two sharing i, and an edge avoiding i must be the pair of their other endpoints, after which no further distinct edges allowed beyond this triangle. Thus ≤5 R plus P, total≤6.
* If P not selected, at most one Q per i (opposite signs co-context). Let q=#selected Q. Every such Q forces any compatible R sign ε_i=σ, so q distinct coordinates fixed. For q=5,4,3,2, allowed even-parity sign strings at most1,1,2,4 respectively. Total with q≤6. For q=1, remaining four signs with fixed parity give eight strings, split into four complementary pairs in those four coordinates (distance4) of which at most one each may be chosen; total≤5. For q=0 the diameter argument above gives ≤5. Thus uniformly ≤6.

Six is attained by P and R all-plus plus four R sign strings whose two minus signs share one fixed coordinate. In particular required9 impossible. This is exact all-word NO on the base context system, not reliance on a numerical clique search. Parent independently verified max compatible set6 by fixed finite enumeration, as well as all45 triples/degree5. This is the classical 27-line incidence pattern but no external cubic-surface theorem needed.

Integer affine system nevertheless feasible: the integer functional ℓ0(q)=q_2−q_7 is in the dual Λ^* since all E8 coordinates have common integer or half-integer parity. It satisfies ℓ0(P1)=1, so base integer values ℓ0(p_i) satisfy all context equations (apply to actual vector sums P1). More generally every \ell∈Λ^* with ℓ(P1)=1 yields integer base solution. We call this the **evaluation lattice** (affine coset), and do NOT assert it is the entire original integer solution set.

## 3. Exact local integer Boolean lattice hull of the base evaluation chart, arity≤3

The evaluation lattice has a particularly explicit coordinate description. Use seven coordinates (x_1,...,x_6,t=x_7), x_8=−t; squared norm Σx_i²+2t². The integer-subgroup part of Λ is D6 on first six (even coordinate sum) times integer t. Basis e_i−e_6 for i=1..5, 2e_6, e_t. Add half-integral vector h=(1/2,1/2,1/2,1/2,1/2,−1/2,1/2) with first-six sum2 even. Every half-integral lattice point differs from h by the integer subgroup. Twice h has integer-subgroup coordinates (1,1,1,1,1,2,1); hence one may replace e_1−e_6 by h, retaining the other six and still generate original integer subgroup. The following seven columns are therefore a genuine lattice basis:

    h, e_2−e_6, e_3−e_6, e_4−e_6, e_5−e_6, 2e_6, e_t.

They are independent (scaled determinant absolute128 as exact finite check), and span all Λ integrally by the preceding relation. All p_i and P1 have integer basis coordinates. In this ordered basis, P1 coordinates exactly (-4,2,2,2,2,3,1), primitive (one coordinate1), hence any integral functional on Λ has arbitrary integer coefficients ℓ∈Z^7 with one affine condition ℓ·P1coords=1 for the evaluation coset, solve last coefficient (unit pivot). The explicit ℓ0 above has coefficients (0,1,0,0,0,0,-1). Homogeneous coefficient lattice is exactly the six free earlier coefficients and last solved linearly. Thus all projected integer profiles on base p_i can be computed by actual integer column-lattice membership.

Fixed exhaustive exact local verification, not search: for each I⊂[27] of size1,2,3, obtain integer affine projection a_I+W_I of evaluations, W_I full integer column image of the six homogeneous directions. For every binary pattern u on I, test membership u−a_I∈W_I via exact column HNF. Form actual admitted binary menu P_I. Check HNF of integer generators {u−u0:u∈P_I} equals HNF of W_I (and u0 is admitted). The exact result across ALL 3303 subsets:

    arity | projected integer rank | binary menu count | multiplicity
      1               1                    2                  27
      2               2                    4                 351
      3               2                    3                  45
      3               3                    8                2880.

Every menu nonempty. **Zero** lattice-hull stability failures (not merely no new real rank): each full integer affine projection equals integer affine lattice hull of its admitted Boolean menu. The rank-two triples are precisely the 45 context triples (their vector sum P1 forces evaluation bits sum1; all3 actual singleton-one patterns admitted); other triples full integer lattice and all8 patterns. Independent root reproduced identical result using exact integer rank/maximal-minor gcd and HNF argument separately. Supplied replay explicitly tests integer HNF equality, no floating rank tolerance. This finite check is a proof of the stated fixed local property, not a universal high-girth claim.

Therefore if any chosen coordinate list of size at most3 consists of evaluations of Delaunay dictionary entries 0,P1,p_i,P1−p_i (repeated or complemented), its projection in evaluation chart also equals integer affine hull of its Boolean projected points. Indeed express each coordinate as constant0/1 or one of at most3 distinct base p_i readouts or its complement; this is an affine integer map f, f(T) for base projection T, and f(aff_Z P)=aff_Z f(P), all f(P) Boolean. It follows even if some coordinates repeat, because every needed f(P) is actual admitted evaluation profile. We will use this invariance under complement/constants, not separate independence assumption.

## 4. Actual proper distinct connected cubic N945 physical construction

Base variables appear5 times each; base rows45, arity3. Use previous exact twin-column cloud compiler with **3 exterior copies** of each context. For each old p_i create 15 actual singleton materials (one per old occurrence in 3 copies), 10 private pair nodes with two actual materials u,v each. Connect pair nodes to singleton nodes by any connected simple bipartite (3,2) graph H, pair deg3, singleton deg2; explicit fixed H is subdivision of ordinary cycle on10 vertices plus antipodal matching (3-regular connected, 15 distinct edge nodes). Include one actual proper row (u,v,w) per actual H edge to singleton w. Finally each of the 135 actual exterior context-copy rows uses its own singleton occurrence for each of its three old points. All actual singleton degree3, pair materials degree3 by construction. Rows proper distinct (H simple, distinct actual copies and role types), whole physical incidence connected (each cloud connected and base contexts connected).

Counts:

    N=27(15+20)=945 actual materials,
    internal pair rows 27·30=810,
    exterior rows 45·3=135,
    total945 rows.

Full actual proper positive cubic native inventory. If physical binary word solves all count-one rows, within each connected cloud pair equations force all singleton values equal and each pair sum1−that value. Exterior then gives an exact-one solution of base27, impossible. Conversely exact/full integer evaluations of base lift with independent pair splits (for Boolean aggregate binary, balanced splits binary). Integer physical chart nonempty via ℓ0, no false inference from integer feasibility. All original physical rows/weights remain in task.

Assign a Delaunay dictionary point p_i^phys to EACH actual material coordinate:
- singleton in cloud p_i: point p_i;
- first private pair member u in cloud p_i: point P1−p_i;
- second member v: point 0.
No actual material is removed or merged as a variable; these are vector labels for the certificate only. Sum of the three points of EVERY physical row equals P1: pair row identity (P1−p)+0+p, exterior actual context sum. Thus for ANY integer functional ℓ∈Λ^* with ℓ(P1)=1, evaluation physical vector x_j=ℓ(p_j^phys) satisfies all actual integer equations A x=1. In particular ℓ0 gives explicit integer particular. Define EVAL={F(ℓ): ℓ∈Λ^*,ℓ(P1)=1}, F the physical evaluation map. It is an actual integer affine sublattice of physical chart; not all its points binary (base NO), not necessarily entire integral solution set.

The fixed physical data and replay:
    c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-data.json
    c7-native-E7-Delaunay-27-45-orthogonality-N945-all-scalar-secant-obstruction-20261227-replay.py.
Data contains doubled seven coordinates, actual E7 basis, base contexts, complete 56 dictionary, all945 physical rows/material/vector IDs. Exact checks: all norms/dots, complete sphere dictionary via classification of E8 roots of norm2 with last-pair sum1, max compatible size6, every local affine HNF, proper distinct actual degree3 and connectivity, integer particular actual row sum1 and vector-labeled row sum P1. No new search; HNF and base enumeration executed on fixed provided construction, physical exact row arithmetic separately verified. Root independently checked 27-point/triple/max-compatible and all3303 local subsets.

## 5. Moment certificate on actual chart, all scalar integer residue secants

Now the key obstruction. Normalize h0=P1/√6, v_j=p_j^phys/√6 (true Euclidean vectors in E7 span). Define a degree-two linear functional on physical polynomial expressions, with

    Ẽ 1 = ||h0||²=1,
    Ẽ x_j = h0·v_j,
    Ẽ (x_i x_j)=v_i·v_j.

This is a pseudo moment functional, NOT a true distribution of physical words. For any affine linear form in x, associate the corresponding combination of v_j and h0; its square has nonnegative pseudo value equal squared norm of that vector. Thus every PSD quadratic of actual affine readouts has nonnegative expectation (Gram construction). All moments rational, since squared normalization6 and original half-integer coordinates. For every actual physical j, Delaunay equality gives ||v_j||²=h0·v_j, so Ẽ x_j²=Ẽ x_j; this includes complement p_j and zero labels. Each actual row vector sum h0 proves the actual Ax=1 relation as a vector identity. Summing across all actual rows and using degree3 gives Σ v_j=(N/3)h0. Hence exact physical centered squared norm at μ=(1/3)1 has

    Ẽ ||x−μ||²
     = Σ(||v_j||²−(2/3) h0·v_j+1/9) = 2N/9.

This is the exact binary-radius baseline in pseudo moments even though no physical exact target exists.

We prove the scalar obstruction for **ANY current nonempty physical affine integer lattice L_current=a+B Z^d inside original Ax=1 that CONTAINS EVAL**, using its genuine entire integer homogeneous basis B and rational affine center c (projection of μ). This includes original chart and subsequent restrictions preserving EVAL. Additional virtual coordinates later are actual affine-defined readouts, and physical projection lattice is used for norm/basis.

First the pseudo representation is supported on affine real hull of EVAL, hence on current real affine hull. Indeed set H={ℓ∈Λ^*:ℓ(P1)=0}, a primitive corank-one subgroup of rank6; ℓ0 provided splits Λ^*=H⊕Zℓ0. H spans over R all functionals annihilating P1. Write \ell_c(q)=q·P1/6 with \ell_c(P1)=1, so pseudo mean of x is F(ℓ_c), in affine real evaluation hull. Decompose each v_j in an orthonormal Euclidean basis with first vector h0. Every remaining component column is evaluation of a real linear functional perpendicular to P1 (divide normalization√6), hence in span_R F(H). Therefore all component columns of v_j−c_j h0 lie in actual K=span_R B, because mean difference c in same current affine hull. In coefficient space via exact left inverse B^+=(B^T B)^{-1}B^T this gives pseudo residual coefficients z−z_* with PSD Gram and exact physical r=x−c mapping. Orthogonality c−μ⊥K then yields

    Ẽ ||x−c||² = 2N/9 − C_0 = R_target,

where C_0=||c−μ||² as in frame theorem. This remains true when current affine restrictions make c differ from μ. Any affine equation holding on real EVAL holds vectorially under these pseudo moments (not just expectation).

Take ANY actual scalar dual witness q∈K with B^T q integral, so q^T homogeneous physical differences integral. Let p(q)=Σ_j q_j p_j^phys (real E7 span). For any ℓ∈H, F(ℓ) is an integer homogeneous difference of two EVAL points, hence belongs to current physical direction lattice. Thus ℓ(p(q))=q^T F(ℓ)∈Z. Any integer functional on primitive H extends to integer functional on Λ^* (use split ℓ0); by double dual identification this extension is evaluation at some q_lat∈Λ. Therefore ℓ(p(q)−q_lat)=0 for all H, whose real span annihilator is line RP1, so

    p(q)= q_lat + γ P1       for some real γ.

For any actual EVAL particular F(ℓ0), q^T F(ℓ0)=ℓ0(q_lat)+γ, integer+γ. Since current integer a differs from F(ℓ0) by a current homogeneous lattice vector, q^T a≡γ (mod Z).

The scalar residual t=q^T(x−c) is in fixed integer translate q^T(a−c)+Z. For any actual adjacent-residue secant choose lower endpoint l=q^T(a−c)+k (k∈Z), so n=t−l=q^T x−q^T a−k is actual integer. The valid scalar quadratic slack n(n−1) is precisely the adjacent secant slack of t². Its pseudo vector is

    Nvec = Σ_j q_j v_j − (q^T a+k)h0
         = [ q_lat + (γ−q^T a−k) P1 ]/√6.

The coefficient γ−q^Ta−k is integer, so this numerator q' is a GENUINE point of Λ. Consequently by empty-sphere inequality (E7-hole),

    Ẽ[n(n−1)] = ||Nvec||² − h0·Nvec
              = (||q'||²−q'·P1)/6 ≥0.

This is the central obstruction: EVERY actual scalar integer-residue secant of EVERY verified dual q is pseudo-valid, including dense nonlocal readout, not just finitely sampled q or coordinate constraints.

The constant nearest-residue bound is a convex combination of its two adjacent supporting secants at the nearest residue (or the single slope-zero chord if two nearest tie). More generally any affine lower of t² valid on the whole integer translate is bounded by the maximal affine lower of same slope (min over actual residues), which is one adjacent secant or convex combination of two meeting at the minimizing residue; hence also pseudo-valid. If using a nonprimitive scalar q with actual image step g=gcd(B^T q)>1, the true readout lies in translate of gZ, not all Z. Normalize by g to another true dual q/g with primitive readout, apply the same proof then scale by g². q=0 trivial. This handles affine lower lines specialized to the actual scalar image, not just the ambient Z relaxation. We do not assert a general arbitrary joint-profile affine quadratic bound.

Now any verified finite scalar dual affine lower frame with PSD leftover as before has an exact decomposition

    ||x−c||²−L = PSD quadratic slack + Σ λ_j scalar-line slack,

λ_j≥0. (The actual coefficient-space PSD is evaluated on the affine readout z; all such squares pseudo-nonnegative.) Every scalar-line slack has nonnegative pseudo expectation by the argument above. Thus L≤Ẽ||x−c||²=R_target. No such frame can certify positive E lower above binary baseline, even though actual integer solutions are all nonbinary. This holds for arbitrary finite bank size, arbitrary exact rational weights/PSD certificate, and any dual readout chosen using current exact integer basis, as long as EVAL contained. It is a strict **scalar certificate-family** obstruction rather than a claim of no integer or no semidefinite formulation whatsoever. No contradiction with earlier dual exact success on other lattices. In particular scalar frame checking of original chart cannot prove this NO.

## 6. Persistence under arity-three integer lattice hull and tight scalar-frame refinement

We now show a genuine invariant against combining those two prior acquisition methods, with precise restriction to affine chart operations. Allow virtual Boolean readouts defined by actual integer affine functions of current physical coefficients; they are not new physical materials or objective rows. For purposes of integer-affine saturation, their defining equalities are retained with virtual coordinates designated Boolean for local menu tests (one does not impose all virtual 0/1 inequalities as hard global integer constraints in the affine lattice object). Physical/virtual exact targets still require their bits. Any algorithm imposing/solving arbitrary additional global Boolean/nonlinear constraints is outside this method.

Invariant: EVAL (with each virtual coordinate an evaluation of a member of the SAME 56-point Delaunay dictionary) remains contained in the current integer affine chart. Its affine moment representation extends to all these readouts. Initially true by §4; all physical coordinate labels are base p_i, complements or0.

**Arity≤3 integral local Boolean lattice closure.** For each selected coordinate scope I (physical/virtual), all EVAL coordinates are evaluations of dictionary points. By §3 signed copies/complements/constants of base labels, its projection T_I equals integer affine hull of its own Boolean patterns. Current chart containing EVAL has admitted integer extension Boolean menu P_I containing those evaluation Boolean patterns. Hence the imposed inverse-image integer lattice hull of P_I CONTAINS every EVAL point. This proof applies at EVERY subsequent step, even if other constraints reduced the current lattice or changed integer basis. In particular no empty chart or empty local menu can occur by these operations (EVAL provides locally admitted Boolean patterns). It is an exact persistence of a nonempty affine integer sublattice, not a claim physically compatible Boolean witness. Arity more than3 not proved; distinct selected base labels at most3 is used critically.

**Tight scalar-frame refinement.** Suppose any measured scalar affine residue frame reaches the exact target radius L=R_target. The PSD + scalar slack decomposition is then tight in pseudo expectation (§5). Each nonnegative pseudo slack of positive-weight term is zero. A rational PSD quadratic with zero expectation under a Gram representation annihilates every component column of its affine vector representation: write expectation as sum of real component quadratic values, each ≥0, so individually0 and PSD matrix times that component vector=0. These component columns generate the affine mean and all evaluation real-direction columns described in §5. Therefore any imposed exact PSD-zero affine equations hold identically on EVAL, and retain it.

For any used positively weighted scalar secant (normalize by actual image step g if necessary), zero pseudo slack by §5 gives q'∈Λ with

    ||q'||²−q'·P1=0.

Thus q' belongs to the **entire 56-vertex dictionary** from §1. The new virtual adjacent-integer Boolean readout n=t−l defined by this secant equality evaluates on every EVAL point exactly as ℓ(q'): from the construction of q' above, q^T F(ℓ)−q^T a−k=ℓ(q_lat)+γ−q^Ta−k=\ell(q'). At any true target tight secant forces n∈{0,1}; one may adjoin this designated virtual bit and its exact defining affine relation. EVAL augmented to n=ℓ(q') remains contained in the integer chart, and its local-menu stability continues because q' is one of the SAME dictionary points. We do not require every evaluation ℓ to make this virtual bit Boolean globally (would be false); its integer affine label and local projection condition suffice for the stated closure procedure. All targets if existent would satisfy Boolean readout; independently solving these global bit constraints is not obstructed.

If a scalar line is a strictly positive combination of two adjacent residue secants meeting at one residue, tightness forces equality in both pseudo slacks. In dictionary terms q' and q'−P1 (or q' and q'+P1, depending orientation) both meet empty sphere equality. If q' and q'−P1 both satisfy ||q||²=q·P1, substitution gives q'·P1=||P1||², hence q'=P1 by Cauchy and first equality. Similarly for q' and q'+P1 gives q'=0. Thus unique nearest residue pin / strict interior supporting slope at a single integer residue corresponds only to constant evaluation bit 0 or1 and holds on all EVAL. If a distinct line has a smaller intercept than the maximal same-slope supporting line, pseudo slack strictly positive; it cannot occur in a positive-weight tight frame. Otherwise such maximal line is a secant or combination as already proved. Thus all exact scalar affine equality refinements covered, including constant nearest bound ties (one adjacent chord, virtual bit).

If multiple tight lines/readouts, perform each such refinement (linear equations and adjoining adjacent Boolean definitions); they all retain consistent augmented EVAL, and no new dictionary labels beyond constants/complements/base. Every later local closure retains it again. By induction, any finite sequence of these exact arity≤3 integer lattice hull and tight scalar frame chart refinements maintains a nonempty true evaluation affine lattice and the same pseudo baseline obstruction on its current physical projection. Therefore no scalar frame in this procedure certifies a positive norm-excess lower or proves empty chart from those exact closure/refinement rules. This is a genuine combined-method boundary, not just an isolated bad scalar inequality. It specifically excludes **only** this unbranched affine chart acquisition and scalar residue certificate family, with no universal lower on running time or arbitrary proofs. Branching on virtual/physical bit alternatives, added nonlinear constraints, larger arity local hulls, arbitrary other necessary equations, joint dual profile affine envelopes, non-tight budget paid-branch covers, or higher-order moment inequalities can potentially defeat the construction. The source is easy to prove NO by the initial combinatorial maximum count.

## 7. Growing proper cubic connected lowgirth fixed-gap version (separate from lattice lower)

Using previously independently audited actual twin-cloud gap proof and expander construction:
B2-native-actual-dual-integer-lattice-residue-projector-frame-exact-energy-certificate-connected-twin-cloud-fixedgap-N12-proof-20261227.md
§§5–6 give connected simple (3,2)-bipartite clouds with 2L pair nodes,3L singleton nodes, uniform edge expansion h=1/6400 by identity plus two random permutations on bip degree3 multigraph then subdivide. High-probability expansion existence for all sufficiently large L; proof of physical majority row rounding checked independently by Graph. No raw new lift.

Here take L=5K: each of the 27 clouds has 10K pair nodes, 15K singletons (matching 5 old context occurrences ×3K exterior copies), physical 945K rows/materials, proper distinct connected cubic, exact same vector labels on every copy. Thus scalar/closure/tight-frame obstruction holds for every such cloud choice and K, independent of expansion (only pair/row connectivity for actual base NO). For expanding choices, direct physical gap: on any binary expanded word assign comparison pair-node bit 1−(u+v) if pair sum0/1, else0. Each comparison edge disagreement implies actual corresponding pair row count not1. Majority rounding all singleton values to cloud comparison majority changes at most U_pair/h actual singleton occurrences, by expansion. Each singleton has one actual exterior row, so total rounded exterior absolute count defect ≤U_ext+U_pair/h ≤U_phys/h. Rounded aggregate assignment is a base27 Boolean word, at least one of its 45 contexts fails (proved combinatorially), hence its 3K exterior copies have absolute defect≥3K. Therefore actual physical U_phys≥3hK, normalized

    U_phys/(945K) ≥ h/315 = 1/2016000.

This is a true all-word physical lower, hence legal-weight lower, not derived from any lattice energy estimate or pseudo moments. All actual pair/row degrees correct, exact source NO, integer affine feasible, and entire scalar dual/hull/tight-method obstruction persists on growing physical fixed-gap lowgirth instances. This does NOT give a highgirth carrier: identical physical column pairs force short incidence cycles; nor does it show arbitrary sources or gap algorithms difficult (the base NO count is elementary). No claim efficiently deterministic construction of the expanding subfamily beyond previous existence, or a reduction to an easy solver.

## 8. Verification and boundaries

Explicit doubled coordinates, genuine lattice basis, complete Delaunay dictionary, true base triples and raw fixed physical N945 instance preserved in associated data/replay. Parent independently verified max compatible selected set6 and all3303 exact local lattice hulls; C7 exact fixed HNF plus physical vector arithmetic confirmed. Empty sphere proof is elementary E8 minimum norm, no numerical distances. All pseudo moments are rational Gram data; no use of a hypothetical hidden actual target. This extends classical E7/hypermetric relations to an actual cubic affine-lattice certificate obstruction. Generalizing to higher arity/joint profile envelopes, or finding positive acquisition outside the obstruction, remains open in this note. No general complexity lower or NP inclusion.
