# Actual affine-code port regions: dual base-packing suppresses true Fourier activity and gives constructive Rado feasibility

2026-12-27. This combines coding-theoretic redundancy, actual uniform witness-factor contraction, C3 complex cavity hypermatching, C7 weighted information-base packing and the classical Rado/matroid-union constructive transversal. It expands the prior three-port parity-block positive class to arbitrary verified affine port codes of high dual/global rank and high physical width. Crucially one extra actual-block resource vertex is retained in the hypermatching so the local law is not double counted. It gives a polynomial exact SAT witness and quasi-polynomial (or in a stronger mass regime simpler) deterministic approximation to the true witness partition on this verified class. No universal raw affine-region acquisition, generic code redundancy, fixed-gap hard-source algorithm, or NP inclusion. All favorable instances proved below are YES. Mathematical result only, no raw run.

## 1. Actual region law and mechanical acquisition from physical parity blocks

Consider a proper ordinary signed OR3 source with an actual partition into internally disjoint local variable regions i and remaining external clauses. Each external literal uses one actual exposed port variable, and each exposed port occurs in **exactly one** external clause. Different ports are distinct actual variable IDs, even when their readouts agree. Each external clause is proper width3 (three actual distinct variables). Internal row owners disjoint; all variables belong to some region (an isolated free port region is allowed if it passes the stated rank criteria). The following is conditional, not a claim every formula decomposes this way.

Assume that after integrating its true internal uniform-independent-truth and uniform-row-witness factors at t=0, region i has positive normalization ζ_i, an actual exposed-state law uniform on a nonempty affine code

  A_i = a_i + H_i ⊆ GF2^(P_i),

where P_i is its actual port set (here P_i denotes a set, not a period subgroup). A true minimizing/satisfying internal witness exists and is mechanically recoverable for every state in A_i. Different regions' normalized laws independent. Use the genuine dual binary code D_i=H_i^⊥ on these exact port coordinates (dimension r_i). Then for any port subset T represented by its indicator d,

  E_{A_i}[Π_(p∈T)(−1)^{x_p}] =
     (−1)^(a_i·d) if d∈D_i, otherwise 0.

All offsets retained; these are true finite-character expectations, not assumed pseudo-moments or independently assigned port marginals.

A useful direct actual acquisition case is internal clauses consisting of proper XOR3 gadgets. Four physical distinct signed clauses on the *same unsigned triple*, forbidding exactly its four wrong parity tuples, encode an actual ternary affine parity relation. For a satisfying triple its four clause true-literal counts are 1,1,1,3 (Hamming distances to the wrong parity tuples), hence internal uniform-witness t=0 factor (1/3)^3=1/27. For an unsatisfying triple one of the four rows is false, hence factor zero. Products over arbitrary such internal gate systems therefore give a common positive factor on their genuine affine satisfying assignments and zero elsewhere. Solve the actual GF2 system, project onto the exposed port coordinates: every reachable port profile has the same number of full internal lifts, by affine kernel-fiber equality. Thus the normalized port law is **exactly uniform on its true affine projection**, with known ζ_i=(1/27)^(#internal parity gates) times the uniform truth probability of the actual internal affine solution space. Ancillary variables need not be unique as long as the true affine system is used.

This internal-gate class can be recognized without origin labels on a constructed source: group actual signed rows by unsigned proper triple; identify a group of exactly four distinct rows forbidding precisely one parity class (test its 8 truth patterns), remove those groups as candidate internal gates, form connected regions of their variable-scope graph, then check that every remaining external row uses actual ports from these regions, each port appears externally exactly once, and that no unowned or multiply counted rows/variables are ignored. A singleton free port is a region with no internal gates. On arbitrary stock, if these verified conditions do not hold, the proposed bank can be rejected (UNKNOWN), or a compatible bank separately tested. This is not general XOR gadget recognition under arbitrary hidden rewrites. Given a genuine region law beyond XOR3, it may instead be supplied by another exact verified oracle.

## 2. True external expansion: block resource vertices are essential

For an actual external clause r, the normalized true witness factor at t=0 is (1/2)[1+(1/3)Σ_(p in r) σ_{rp} s_p], where s_p is its actual port spin and σ the actual literal sign. Formally put external activity u and factor a=1/2, so use a(1+uΣ σ s) and at actual t0 u=1/3. Expanding picks at most one actual port per external row.

Region i contributes exactly zero unless its selected-port indicator d lies in D_i; if nonzero there its multiplier is the actual sign (−1)^(a_i·d), times actual literal signs. For d∈D_i nonzero, if it selects two ports in the same actual external row its contribution is inadmissible and discarded. Otherwise its actual selected external row set S(d) has size |d|. It contributes activity c_{i,d} u^{|d|} with c_{i,d}=±1 from the true affine offset and signs.

Careful accounting: an expanded word chooses **one dual subset per local region**. Two disjoint nonzero codewords of the same region must not be multiplied as independent choices (their union is a single codeword in the original expansion). Therefore introduce one purely algebraic resource vertex b_i for each actual region i. The hyperedge for a nonzero admissible dual word has support S(d)∪{b_i}, and retains its actual region/codeword label. Its weight is c_{i,d} u^{|d|}; the extra resource vertex enforces one choice per region, it is not an original source row or material. Distinct labeled same-support hyperedges retained or aggregated exactly if their signed coefficient sums warrant, never chosen simultaneously since they overlap. An empty dual word is the choice of no hyperedge for that block.

Then compatible codeword choices are EXACTLY vertex-disjoint hyperedge families on the actual external rows plus these explicit block resource vertices. Thus the true source uniform-witness partition at t=0 is

  Z(0) = [Π_i ζ_i] (1/2)^{m_ext} H_ext(1/3),

where H_ext(u) is their genuine finite signed hypermatching polynomial, H_ext(0)=1. Its degree is at most m_ext (every selected port consumes one distinct actual external row), regardless of added resource vertices or local code size. This is the only algebraic extra capacity. All output truth variables/literals are actual original ports/regions.

## 3. Mechanical dual redundancy bound via information-set packing

Let L_i mutually disjoint actual information bases of D_i be given/verified: coordinate sets J_{i,l} of size r_i whose restriction maps D_i bijectively onto GF2^{r_i}. Obtain them mechanically by linear matroid union on an exact generator matrix of the actual projected dual code, as in the preceding C7 code-packing theorem. Zero-dimensional dual has only zero subset and contributes no hyperedges; treat it as trivial.

For z∈(0,1), since the bases are disjoint,

  Σ_(d∈D_i) z^|d|
    ≤ Σ_d Π_(l=1)^L_i z^|d_{J_l}|
    ≤ Π_l (Σ_d z^(L_i |d_{J_l}|))^(1/L_i)
    = (1+z^L_i)^{r_i}.

This is exact Hölder with each projection bijective, not independence of information-set coordinates across bases. Thus its total nonzero dual-word weight sum is at most

  A_i(z)=(1+z^{L_i})^{r_i}−1.                                         (A)

Every nonzero d uses at least one coordinate in each J_l, so has weight at least L_i as well. The partition hyperedges use at most these words, since repeated external-row incidences were excluded. No need enumerate D_i to certify (A). All parameters actual and mechanically verifiable. If some region lacks favorable bases, certificate failure is just UNKNOWN.

## 4. Verified complex cavity zero-free at the hard external activity, without listing all dual words

Take the actual hypermatching of §2 on external rows plus explicit block resource vertices. Use C3's exact induced-subset deletion cavity principle: for each vertex v, H_U=H_(U−v)+Σ_(h⊆U containing v) w_h H_(U−h). Telescoping H_(U−h)/H_(U−v) over the other vertices uses smaller ratios with the common removed neighbor v absent. Uniform positive message a and radius rho are sufficient if for every actual ordered neighbor (v,r),
 
  a+Σ_(h contains v, excludes r) rho^{weight(h)} a^(−(|support h|−1))≤1,

and the full incident sum (without excluding r) is strictly <1. The actual weight(h)=|d| is its power of u; support size |d|+1 includes the block resource vertex. This is the same induction on induced subhypergraphs even with this extra resource label. No artificial local words accepted. All signs have modulus1.

Choose **a=1/2, rho=2/5>1/3**, so z=rho/a=4/5. For each actual hyperedge labeled d, its activity bound times its cavity inverses is exactly (rho/a)^|d| (not a z^|d|; the resource vertex adds one). At block-resource vertex b_i, the full incident sum is at most A_i(4/5) from (A). At a real external row, at most three actual port incidences could cause any touching hyperedge; summing the corresponding block bounds (possibly counting the same block twice, safe) gives ≤3 max_i A_i(4/5). Thus the simple explicit sufficient condition

  A_i(4/5) ≤ 1/12 for every region                              (C)

makes full incident sums ≤1/4<1 and all conditioned sums plus a ≤3/4<1. This proves H_ext(u) nonzero throughout complex |u|≤2/5, **including t=0 external u=1/3**, although the global dual rank and number of hyperedges may be huge. All checked values rational powers of4/5 with integer L_i,r_i polynomial bit sizes; verifying the bound does not enumerate dual words or the resource hypergraph. L_i≥C log(r_i+1) with a sufficiently high fixed constant implies it for large r_i. Actual certificate is measured, not generic from balanced signs. Real H_ext starts at1 and has no zero to 1/3, so positive there, hence actual source satisfiable. No inference of arbitrary source SAT merely from existence of affine blocks; the redundancy condition is essential.

### Deterministic true partition approximation

Because H_ext is a polynomial of degree≤m_ext, constant term1 and all roots outside |u|≤rho, the Taylor truncation of log H at 0 through order k has error at u=1/3 at most

  m_ext ( (1/3)/rho )^(k+1) / [ (k+1)(1−(1/3)/rho) ],

by expanding each root factor log(1−u/α) and summing the geometric tail. Choose the continuous logarithm from H(0)=1; at real target H positive. Here ratio5/6 is fixed, so k=O(log(m_ext/ε)) suffices.

Compute the first k exact coefficients without listing all hypermatchings: directly enumerate all choices of at most k actual external port incidences (at most (1+3m_ext)^k possibilities), reject if two share a real row, and for each region verify by Gaussian membership that its selected subset lies in D_i. Its exact coefficient sign is the actual literal product and affine offset sign; the successful incidence choice contributes one monomial of its total cardinality, exactly as §2. This inherently enforces one chosen dual subset per region. Sum exact signed coefficients (zero allowed); bit lengths O(k log(m_ext+1)), then compute the truncated formal log by power-series division/integration (or recurrence H'/H). Thus deterministic quasipolynomial in encoded N,1/ε arithmetic time for inverse-polynomial/constant relative precision, with actual ζ scalar counted exactly; ordinary rational log/exp approximations yield the corresponding relative partition estimate. This is not the bounded-degree connected-cluster algorithm's polynomial claim when hyperedge sizes/degrees grow; here QP enumeration is explicit. For fixed bounded block sizes the prior connected-cluster method may be polynomial as a separate established result.

Stronger total-mass regime: if Σ_i A_i(1/3) is already ≤c ε for suitably small c, then total absolute hyperedge activity≤that sum. Absolute nonempty matching expansion ≤Π_h(1+|w_h|)−1≤exp(sum)−1 bounds |H_ext(1/3)−1| directly by O(ε). In this verified regime one can simply approximate H by 1 after exact ζ factors, without any coefficient enumeration; this also accommodates very large block codes if their actual L_i are logarithmically large in the total input.

No optimization of a guessed pseudo-law, no zero-free claim for arbitrary hard source. In fact every source meeting this sufficient law/bound is YES, as the constructive next theorem makes explicit even under weaker packing.

## 5. Constructive actual source witness from the same dual packing (even L≥2)

There is a useful combinatorial counterpart that **finds** a genuine SAT word rather than relying on partition positivity and fragile pin self-reduction. It works even with L_i≥2 (when r_i>0), much weaker than (C). This is classical matroid independent-transversal/Rado applied to the true primal port spaces, but the novel shared acquisition is that the same *dual information-set packing* supplies both this and the complex analytic mass bound. Credit prior C3 row/phase matroid union and actual parity-block constructions.

For any region i and actual port set T⊆P_i, let D_i[T] be the actual subspace of dual words supported inside T. Since restriction to each actual information basis J_l is injective on D_i, its restriction to D_i[T] has at most |J_l∩T| coordinates (all other positions zero). Therefore

  dim D_i[T] ≤ min_l |J_l∩T| ≤ |T|/L_i.

The true primal evaluation matroid of the homogeneous code H_i has as each port element its linear readout normal in a basis of H_i. The rank of T is dimension of its actual port projection H_i→GF2^T. Its annihilator consists precisely of D_i[T] (extend a T-linear functional by zeros), so

  rank_primal_i(T)=|T|−dim D_i[T] ≥(1−1/L_i)|T|.

For zero dual, primal rank full, same or stronger bound. This is a true local projection surjectivity condition, not using the affine offset to manufacture independence.

Consider the direct sum of these actual primal linear matroids over all actual port labels, and the partition matroid by external row (at most one port per row). For any subset R of real external rows, its union contains exactly3|R| ports (proper rows, each port occurs externally once). By direct-sum rank additivity and L_i≥2, their real rank is at least (1/2)·3|R| ≥|R|. Thus the Rado independent-transversal Hall criterion holds for every real row subset. Standard polynomial matroid intersection between these two matroids finds one actual port per every external row with globally independent primal readouts; verify rank and row coverage explicitly. This is ordinary linear/partition matroid intersection, no invented arbitrary feasibility oracle.

For each region, prescribe its chosen actual port bits so their real literals are true (use the actual sign; subtract affine offset a_i in the corresponding linear equations). Independence means the homogeneous projection onto those selected ports is surjective, so a true state in A_i with those chosen signed values exists and is found by Gaussian elimination. Backfill the genuine internal parity system or other verified local witness. Every covered row has its actual true selected literal, all internal rows hold, and actual output verified. No implicit self-reduction that might destroy the cavity condition. Thus this class is always SAT, even with arbitrary external signs and overlapping blocks' external incidences, despite a huge raw/global topology. This is not a template permitting arbitrary fixed-gap NO and no NP inclusion.

## 6. Genuine dense affine-code blocks and a growing high-width physical carrier

For a broad explicit family with the exact structural certificates, let r_i=r≥2, L≥3 and for each region choose any binary r×r invertible matrices M_2,...,M_L and take the generator of its dual code

  G_D=[I_r | M_2 | ... | M_L].

There are n_p=rL actual port coordinates; every column block is an information basis, so packing L verified, and every nonzero dual word weight at least L. The homogeneous primal code is H=ker G_D, or any affine shift specified by a true RHS b. This gives many dense, genuinely correlated local shapes beyond the three-port single parity check. To ensure each internal region is physically connected, one may fix M_2's first column to the all-ones vector and its remaining columns e_2,...,e_r; it is invertible (first coordinate distinguishes first column). Thus one common port participates in all parity-check rows. Every port has nonzero column in some row. All other M_j arbitrary invertible (can be dense). We do not need a randomness or distance conjecture beyond the explicit L bases.

Realize each independent parity-check row of G_D x=b by proper actual XOR3 gate chain: for support length k=3 use one parity gadget; for k≥4 use k−3 fresh prefix XOR outputs (two-input XOR relation has three distinct variables), and a final ternary parity constraint on the last accumulator and two ports. Each gate encoded by its four signed distinct forbidden-pattern clauses. Ancillaries private to a check, each satisfying port vector determines all prefix ancillaries uniquely. Each basis row has weight≥L≥3, so no fake repeated-variable or unary parity gate needed. Distinct gadget scopes by fresh ancillaries (if length3, distinct independent parity-check supports); every region connected through the all-ones column and each gate chain. If G_D rows nonzero independent, every affine RHS has solutions. Each actual internal parity gate has constant genuine satisfying witness factor1/27, so the explicit region law is the true uniformly weighted affine code of §1. Its known normalization is 2^(−r−number of private prefix bits)·27^(−number of ternary parity gates). This physical realization can have high occurrence before balancing (each port may be in many checks); its explicit size is polynomial in r,L and the matrix encoding.

For genuinely growing interregion geometric width, choose an arbitrary growing connected simple cubic bipartite graph J on b block vertices and b row vertices with unbounded treewidth, e.g. the cubic split-torus graph of C3's parity-block control (ordinary grid minor). Make n_p=rL divisible by3 (say r multiple3). Partition each region's actual port list into batches of three; for every batch create one full copy of the external row shore of J, attach each block's three actual batch ports bijectively to its three distinct incident J row neighbors. The three real variables in each external row come from three distinct blocks; each port used exactly once. External signs may be arbitrary. This realizes all external clauses as actual proper signed rows, physically distinct by port IDs. The whole source incidence connected, and contracting each connected local internal region and retaining one external layer gives J as a physical minor, so raw width grows. Choose L≥C log(r+1) for (C), and stronger total-mass regime if desired. Rado constructs an exact source word for any external signs; the true partition approximation is analytic rather than a treewidth method.

If an all-variable balanced exact-five source is desired, apply the separately verified uniform-witness exact-five completion to this proper core (no isolated variables; every port belongs to a check and an external clause; prefix bits internal). It gives proper connected signed degree-five physical variables and an exact computable scalar transfer of the true t=0 witness partition, preserving true SAT/backfill. Because the present dense port code graph can have growing original max degree, do not assert a uniform fixed-gap loss constant for a hypothetical NO family from this construction; all here are scoped YES by the proved redundancy criterion. Contracting the explicit equality completion blocks and deleting helpers retains the core incidence as a minor, hence high width still. The analytic/constructive method uses the true contracted code partition, not a claim the raw balanced source has small native width or generic local affine pattern.

## 7. Scope and cross-domain consequence

Dual information-base packing supplies two independent but complementary effects: exact primal projection flexibility sufficient for Rado actual literal providers, and weighted dual character mass small enough for **true complex zero-free through the hard external activity t=0** even at high global rank and high raw width. The block resource hyperedge resolves the otherwise incorrect assumption of choosing multiple dual subsets per region. The polynomial witness and QP true partition are explicit actual algorithms on a verified positive class, not a generic solver. In particular arbitrary adversarial balanced exact-five/Petrank sources may not present nontrivial affine region codes, adequate dual redundancy, or true uniform port laws. No universal positive or negative NP result follows. The remaining challenge is to acquire more general true nonlinear local contractions or enough of this structure with rigorous paid error on adversarial sources.
