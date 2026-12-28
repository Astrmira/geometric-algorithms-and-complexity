# Actual proper connected cubic 21× path occurrence-cloud YES family: raw odd rank-cover near lower bound, analytically accepted loggirth transfer, and blind polynomial signature solver

**Purpose.** A strict method limitation for the direct rank2-plane hitting / paid rank-LP theorem (28 Dec 2026), not a hardness claim about native B2. Unlike the prior abstract connected logical non-X boundary, this proof builds an **actual proper connected square cubic incidence base**, computes its whole raw real and GF(2) affine chart including private equality-group directions, and proves a linear rank-cover lower bound even if a constant fraction of physical rows may be paid. The previous exact-rank loggirth cyclic lift theorem applies analytically to the growing base family; no new finite lifted instance is sampled or replayed. On those same actual repeat inventories a blind raw normal-signature parser solves the exact target in polynomial time. Thus the rank-cover obstruction remains genuine after loggirth and cannot be mistaken for difficulty of the instance or a general algorithm lower bound.

The standard positive 21× occurrence cloud is established prior; all structural properties needed here are proved directly, including the actual raw odd chart rather than just its logical quotient. The highgirth transfer is by the prior C3 archived theorem, not an independent new lift proof. Graph and B4 independently reviewed actual base degree/connectedness, raw rank and hit count. Root verified the exact archived uniform polynomial/girth scope.

## 1. Logical path source: elementary exact target and rank2 directions

For integer t>=2 use the logical positive exact-one source with R=2t-1 distinct rows:

    (a_i,b_i,c_i)          i=1,...,t,
    (a_i,a_{i+1},d_i)      i=1,...,t-1.

All indicated labels are distinct except shared a_i. The source is connected (successive triples linked by cross rows). Variable occurrence counts are 1 for b_i,c_i,d_i and at most 3 for a_i (one triple plus at most two cross rows). Every variable occurs at least once. A true exact assignment is a_i=b_i=0 and c_i=d_i=1.

The complete real affine row equations leave the 2t inputs a_i,b_i arbitrary and determine

    c_i=1-a_i-b_i, d_i=1-a_i-a_{i+1}

over the reals. The complete odd GF(2) chart analogously leaves independent a_i,b_i free and has

    c_i=1+a_i+b_i, d_i=1+a_i+a_{i+1}.

Let V_log be its 2t-dimensional normal space with unit axes A_i,B_i. Its distinct nonzero logical normals are

    E1 = {A_i,B_i},
    E2 = {A_i+B_i, A_i+A_{i+1}}.

No extra affine constraints or columns are omitted. The two sets E1,E2 are each independent over GF(2) (and the analogous real normals too if signs changed). E1 is the unit basis. E2 consists of the edge-incidence sums of a tree on 2t named phase axes: a path through the A_i vertices and a B_i leaf attached to each A_i. Independence is proved by leaf elimination (a nonempty edge subset of a tree has a degree-one vertex, hence nonzero sum in GF2). Thus **any rank-k subspace** H of a space containing V_log can contain at most 2k of these actual distinct logical lines, by applying independence separately in E1 and E2. All logical normals are nonzero, including outputs and endpoints. This simple two-independent-family property is central to the lower bound.

## 2. Literal actual positive cloud construction and degree/connectedness

We now construct an actual positive square cubic hypergraph from the source; this section does not require a guessed quotient, an optimizer, or highgirth.

Replicate each logical source row three times as actual payload rows. For each logical occurrence introduce three distinct actual clone labels, one for each replica of its own logical row. For a logical variable v with d_v occurrences there are 3d_v distinct clone labels. Make these the distinct edges of a connected cubic bipartite MULTIGRAPH on d_v left group vertices and d_v right group vertices. A concrete choice takes the three perfect matchings whose edges connect index j on the left to j,j+1,j-1 modulo d_v on the right, respectively. Their edge IDs remain distinct even when endpoints coincide (at d_v=1,2). The first two matchings alone connect the bipartite vertex groups for d_v>=2, by walking between adjacent cyclic indices; d_v=1 is connected trivially. Each clone is exactly one such identified edge, incident to one group on each side.

For every actual group vertex g of this auxiliary graph, introduce two new distinct private material labels p_g,q_g. For each of its three distinct clone edges x add the actual ternary positive row (x,p_g,q_g). These are the **three equality-group rows**. Every clone also participates in exactly one actual payload row (its particular logical occurrence replica), all labels on each payload row distinct because the logical row has distinct variables.

Count exactly:
* sum_v d_v =3R;
* actual clone labels =3 sum d_v=9R;
* actual groups =2 sum d_v=6R;
* private labels =2*6R=12R;
* group rows =3*6R=18R;
* payload rows =3R.

Thus the actual inventory has

    N0=21R actual material labels =21R actual rows.

Every clone has degree three (two group incidences plus its one payload incidence); private p_g and q_g each have exactly the group's three row incidences. Thus square positive cubic. All row material triples have distinct labels. All actual rows are distinct: equality rows of one group differ by clone; different groups have disjoint private label pairs even if the auxiliary edges share endpoints; payload rows use clone IDs only and their distinct replica/occurrence labels; no private-containing equality row can equal a payload row. The auxiliary multigraph's parallel edges are distinct **material clones**, never repeated physical triples or repeated material positions within one triple. This is a proper connected actual 3-uniform cubic incidence inventory, not a multiset of duplicate physical rows.

Connectivity follows explicitly. Inside each logical variable the connected auxiliary group graph and clone incidences link all its actual clone labels and private group labels (each group has rows incident to all its three clones through the same private pair). Payload rows link these variable clouds according to the connected logical source path. Hence the entire actual bipartite material/row incidence graph is connected.

A true actual exact target exists: assign each clone the value of its logical source variable for the exact assignment above; every payload row exact. In every group choose p_g=0, q_g=1−lambda_v where lambda_v is its logical variable bit, so all three actual equality rows exact. Degree counting then gives legal exact weight N0/3. This is a symbolic exact target on the actual base, not an empirical result.

## 3. Whole raw real and GF(2) affine charts (no private-phase peel)

Consider the actual incidence real row equations sum=1, or the actual GF(2) parity-one equations. In a group g, the three equations

    x_1+p_g+q_g=1,
    x_2+p_g+q_g=1,
    x_3+p_g+q_g=1

imply x_1=x_2=x_3 by subtracting (adding in GF2). Conversely equality of those clones and the remaining private sum equation suffices. Connectedness of the auxiliary group graph forces ALL clones belonging to one logical variable v to have a single shared value lambda_v. No equation of a different variable cloud enters these group equalities.

After substituting, the three payload replicas impose exactly the original logical row equations, not any additional independent restriction. Every group has exactly one independent free private phase p_g, with q_g=1−lambda_v−p_g over the reals, or q_g=1+lambda_v+p_g over GF(2). All such choices extend: these are precisely the raw affine solutions of the actual base row system, because actual rows are exhausted by these group equations and payload equations. The input variables a_i,b_i and the 6R independent private p_g values freely parametrize all solutions, with their logical outputs and private partners uniquely determined. Thus the whole raw homogeneous normal/kernel dimension is

    d_real=d_GF2=2t+6R.

This is before any canonical private split fixing, and is a **raw exact rank** statement over both fields. In particular equality of real/GF2 nullities is not inferred from one logical solution.

For the raw odd GF2 chart, write eta_g for the independent coordinate normal of p_g; all eta_g independent of each other and of V_log. The two private label normals are eta_g and eta_g+ell_v, where ell_v is the nonzero logical normal of that group's variable. Thus each of the three actual rows of group g has exactly the same genuine rank-two normal plane

    W_g = span(ell_v, eta_g),

with its three nonzero lines literally the clone normal ell_v and the two private label normals. Every payload row is rank two on V_log as well (its two input axes independent and third is their sum). Consequently there are **no rank0 or rank1 rows to eliminate** in the raw odd chart of this base by the earlier necessary unary saturation. The large independent split phases are part of the actual phase normal space, not hidden by substituting a chosen private witness. All following cover lower bounds hold on this actual chart. Arbitrarily eliminating private split phases by an existence-safe canonical backfill would be a different algorithmic route, not a counterexample to the raw rank-cover bound.

## 4. Raw physical plane-cover rank/pay lower bound

Consider any subspace H of the **whole raw actual phase-normal space**, of dimension k, containing arbitrary virtual directions if desired. The direct rank-cover condition hits a row precisely when H meets its rank-two normal plane nontrivially. We bound the number of equality groups it can hit.

First, the logical normals ell_v contained in H number at most 2k by §1's union of two independent sets, even though H may contain private directions. A logical variable occurs d_v<=3 times and has exactly 2d_v<=6 actual groups. Therefore at most 12k groups can be hit via their logical line ell_v in H.

For every other hit group g with ell_v not in H, the intersection of its genuine plane span(ell_v,eta_g) with H contains either eta_g or eta_g+ell_v (one actual nonzero private line, or both would also give ell_v, impossible here). Choose one such actual line. Across distinct groups the chosen vectors are independent: each has coefficient one in its own unique independent eta_g position and zero in every other group's private phase position. Thus at most k groups can be hit in this second way.

Combining, H hits at most 13k of the 6R actual equality groups. Each group accounts for exactly three distinct original physical row owners, and all three have plane W_g. Hence

    #unhit original physical rows >= 3(6R-13k)
                                 = 18R-39k.              (1)

This is valid for every normal subspace, not only one generated by actual normals or a selected basis. It uses actual original physical row multiplicity, rather than treating a group as one deduplicated objective. If the right hand side is negative it is simply a weaker trivial lower bound.

For paid rank-cover budget P on the raw base, i.e. H must hit every original row except at most P, (1) implies

    k >= (6R-P/3)/13.

In particular for any fixed alpha<6/7 and P<=alpha N0,

    k >= ((6-7alpha)/13) R = Omega(t).                   (2)

At alpha=0 this still requires linear rank in the growing base. This strictly limits the preceding direct LP rank-cover route (its useful comparator dimension cannot be polylogarithmic here), even if a substantial fixed fraction of physical row owners can be paid. It does not lower bound other algorithms, and is not a D lower bound (the stock is exact YES). The previous tag-compatible small-non-X basis condition implies a hitting span, so it is obstructed at least as strongly on this raw chart.

For the rank-cover LP itself, by its verified threshold theorem a solution at (k_LP,P_LP) would yield a real hit span rank<=6k_LP and missed owner count<=2P_LP. Inserting in (1) shows 6k_LP >= (6R-2P_LP/3)/13, so low LP comparator rank cannot be rescued by a fractional solution if P_LP is a sufficiently small fixed fraction. This is an optional algebraic consequence, not a separate SDP/algorithm experiment.

## 5. Exact-repeat transfer to growing logarithmic girth (analytical only)

For any L-sheet connected proper incidence cover of this base whose **full GF(2) parity kernel is exact base-repeat** (the rank-safe repeat condition), every odd affine word of the lifted inventory is fiberconstant and corresponds to a base odd word. Proof: an odd particular base word repeats to an odd word on the cover. Subtract/add it from any lifted odd word; the difference lies in the full lifted kernel, which by the exact-repeat premise consists precisely of repeated base homogeneous words. Thus the entire lifted odd chart is the repeated base chart, with the same full dimension and all the same affine normal functions up to invertible change of phase coordinates. The actual original row planes are repeated with multiplicity L. Exactly one full base row orbit of L actual original row owners corresponds to each base row. Rank-cover lower (1) transfers literally:

    #unhit lifted original physical rows >= 3L(6R-13k),
    N = 21R L.

If P<=alpha N with alpha<6/7 then again k>=(6−7alpha)R/13=Omega(t). This is not an assumption that nearby legal words are fiberconstant or any fixedgap-NO transfer; the bound refers precisely to the full raw odd-chart normal rank-cover parameter and original row planes. The base exact word repeats to an actual exact YES of the lift.

For completeness we cite the prior uniform deterministic 3-power cyclic exact-rank-preserving loggirth theorem at the **growing-base** scope actually verified by root in archived C3 proof:
`dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md`, §4.

That theorem applies to any connected actual proper ordinary square cubic base of size n0. Precisely, for target G=max(6,ceil(log_2 n0)), each stage with girth g_i<G obtains a cyclic width L_i<=exp(C g_i) for an absolute constant C, increases girth to at least 2g_i, and preserves full GF2 exact repeated kernel/odd words. The sum of stage girths is <2G. Hence final log n <=log n0+2CG=O(log n0) uniformly, final size <=n0^{O(1)} with absolute exponent, and girth>=G=Omega(log n). The theorem is an exact YES/NO and normal-rank repetition theorem, not fixedgap-NO transfer. Root verified this precise uniform archive statement; we use it without rerunning any finite highgirth experiment or rederiving the lift algorithm. The base in §§1–3 meets exactly its proper connected square cubic premises (even equality of real/GF2 nullities checked).

Applying analytically as t grows, N0=21(2t−1)=Theta(t), final N<=N0^{C'} for a universal C', so t>=c N^beta for some fixed beta>0. The accepted exact-repeat highgirth family is true YES, has logarithmic girth, and for every fixed alpha<6/7 its raw odd rank-cover comparator hitting all but alpha N rows requires rank Omega(t)=Omega(N^beta). This is an analytic existence/application of the previous theorem with exact hypotheses, **no new finite raw lifted stock**. It obstructs a generic polylogarithmic raw direct rank-cover solution even on easy logarithmic-girth YES. It does not contradict, for example, general subexponential real-nullity enumeration or other structured exact solvers.

## 6. Blind polynomial exact solution on the very same actual inventories

The preceding lower bound is only a method obstruction, as the same actual base and every verified exact-repeat cover admit a simple raw-signature exact solver without compiler labels or known source assignment. We prove mechanically identifiable signatures and complete backfill, rather than presupposing the hidden groups.

Compute the raw GF2 odd affine chart by Gaussian elimination from the actual input rows. Group actual material IDs by their **full affine readout signature**, i.e. the pair (linear normal, affine offset) in this computed phase parametrization. An invertible change of phase coordinates and affine origin cannot change equality of readout functions, so grouping has the following exact structure on our family:
* All base clones of logical variable v have identical complete affine readout, and distinct logical variables have different nonzero normals by §1. Hence a logical signature class has size 3d_v L (take L=1 for the base), in {3L,6L,9L}.
* The two private material normals of group g are eta_g and eta_g+ell_v; they are distinct since ell_v nonzero, and distinct from every logical normal because of the unique private coordinate. Normals of private materials from different groups are distinct by those independent private coordinates. Thus each base private material gives a separate affine signature class of size L, corresponding precisely to its actual lifted copies. No two private roles or logical variables are merged. The same base clone equality across all actual odd words (not merely one known witness) ensures their full offsets agree.
* The full repeated odd chart premise ensures these statements on the raw lifted inventory even though the computed basis/origin may be unrelated to the base construction. No deck map is needed.

Therefore the minimum observed signature-class multiplicity is exactly L. High classes of multiplicity at least 3L are exactly logical variables; low classes of multiplicity L are exactly private labels. This identification uses actual measured multiplicity of full affine signatures. The algorithm need not know L or the original occurrence counts in advance; on arbitrary inputs verify the following structure and return UNKNOWN if it does not support the reconstruction (or use another solver).

Every actual row is of one of two literal signature types:
1. a payload type with three distinct high classes; its deduplicated sorted high triple is exactly one logical source row;
2. an equality-group type with one high class and two distinct low classes. Its deduplicated triple corresponds exactly to one group. Each low class appears only in that one distinct group triple (all its actual original row occurrences use the same high and same other low class). Different groups may share a high signature, but cannot share a low one. Even after a repeat lift the row count multiplicities are exactly all those repeated physical occurrences. These statements follow from the actual group labels and affine phase identities above, not a speculative adjacency pattern.

Use the following blind algorithm:
* check the measured high/low partition and every literal original row's type, distinctness of classes, and uniqueness of each low class's pair/high partner across all its occurrences. Deduplicate the all-high triples only for the logical assignment search; retain actual rows for ultimate verification.
* Compute the number of DISTINCT deduplicated high triples in which each high signature occurs. Verify every deduplicated high triple contains at least one high class of incidence one. This always holds here: original logical rows (a_i,b_i,c_i) contain the two private logical labels b_i,c_i each in one logical row; cross rows (a_i,a_{i+1},d_i) contain d_i in one logical row. Deduplication removes the three payload replica multiplicity and L repeats without losing the actual type. No recognition of a_i versus b_i/d_i is necessary.
* Assign zero to every high class with incidence >1. For each distinct high row, choose one of its incidence-one classes to assign one and set its other incidence-one classes to zero. No such class belongs to another distinct high row, so these assignments are consistent. Every high row then has exactly one selected. High classes with no high-row occurrence would contradict the expected source but can be checked explicitly.
* For every distinct one-high/two-low group row type with high bit lambda, choose one of its low signatures to assign zero and the other 1−lambda. The unique low-partner structure makes the assignment consistent across all actual row occurrences sharing that type. Each group row is exactly one.

Assign each original physical material its signature class's bit. Independently verify ALL original actual physical row counts equal one and the actual weight is N/3. The reconstruction is a literal exact word proof even WITHOUT needing to check that arbitrarily assigned signature bits lie in the computed affine chart: all verified actual exact rows imply odd parity automatically. On this family the structure guarantees success; on other stocks no unjustified success is inferred from multiplicity guesses alone. The entire algorithm uses Gaussian elimination, exact equality of affine signature vectors, count/dedup, and local assignments, polynomial in N. It works blindly on the raw rank-safe highgirth repeat lift without its hidden role labels, deck partition, or supplied true solution.

Consequently this analytic growing actual logarithmic-girth YES family requires polynomially growing rank-cover span even if paying a small constant fraction of actual rows, yet has the foregoing complete raw polynomial exact solver. The rank-cover LP or a small non-X basis comparator is simply the wrong semantic structural measure for this source. This is the intended honest obstruction plus a constructive bypass; it is not an NP hardness claim.

**Independent checks.** Graph and B4 both independently reviewed proper actual 21× construction (including parallel auxiliary edges as distinct physical clones), connectedness, complete real/GF2 raw dimension, logical normals union of two independent sets, occurrence and unique private-coordinate bound, exact owner count and target. Graph additionally checked the blind complete affine-signature parser and physical backfill. Root verified the uniform growing-base rank-safe loggirth theorem in archive §4 and approved blind signature backfill with the stated multiplicity/type checks. No raw or new lifted replay.
