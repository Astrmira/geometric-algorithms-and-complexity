# B4: exact random incidence nullity density and tree kernel decomposition

**Status: PROVED** for BOTH original m=4n slot targets (uniform and weighted fixed-count planting p=13/25), binary incidence matrix over GF(2). Let ν(G)=dim ker B_G, peeling synchronously degree 0/1 vertices and incident slots until its 2-core, and ν_core corresponding core kernel dimension. Then
 * ν_core=O_P(1) (tight, not asserted w.h.p identically zero).
 * ν(G)/n→θ in probability, where x is largest solution of x=1−exp(−12x²), and
   θ=(1−x)(8x²−4x−3)∈[.000006144665435360,.000006144665435361].
This improves main 20-transfer.tex's coarse `ν<n/25` rank statistic to exact limiting density. The proof uses tree/cyclic support decomposition and finite-round peeling only; does not require a global 2-core size theorem. All original slots internally distinct, multiplicities retained. This is independent random incidence linear algebra/statistical separation; no new worst-case reduction, hardness, efficient detection or B2/NP line claim.

## 1. Preliminaries and true-law uniform constants

Original graph has n old vertices, m=4n independent unordered internally distinct triple slots, with replacement across slots. Matrix B has one row per actual slot copy and one column per vertex, exactly three distinct ones in each row. Weighted target labels IID p=13/25 conditional nonempty, q=12/25, f=(0,25/13,25/169,3925/2197), exact normalization. Condition on any typical truth class fraction θ_n→p in a shrinking deterministic window of probability1−o(1). All bounds below uniform on that event; likewise null. Slot-type limiting law P=(0,432,36,157)/625. Under weighted model, averaging f over two peer labels at limiting proportion p gives1 for either fixed root label; averaging over a third peer at p gives1 for either fixed pair of labels, using the centered-product form of f or exact p,q substitution. Distinct finite sampling and θ_n→p preserve averages1+o(1) uniformly. Thus conditional incidence probabilities
   Pr(v∈e)=(3+o(1))/n, Pr({u,v}⊂e)=(6+o(1))/n² (distinct u,v),
for an original slot. Higher atom bound O(n^-3) uniform. Under null these hold directly. This is stronger than just bounded atom assumption because one- and two-root marginals balanced. 

For any support S of k vertices, α=k/n, let bad mean slot intersects S oddly. The indicator of odd t (t=0,1,2,3) ≥t−2 binom(t,2) pointwise. Hence
 Pr_bad ≥ (3−o(1))α − (6+o(1))α².                         (1)
This bound valid for arbitrarily small α uniformly (error scales α; derive from sums of singleton and pair incidences, rather than absolute O(1/n) per row). Also probability any specified pair contained≤(6+o(1))/n² uniformly. These are all true conditional slot laws, not independent endpoint approximations.

## 2. No kernel vectors of linear support ≥.001n

We prove w.h.p. no support vector x with k/n>ε=1/1000 satisfies Bx=0. This eliminates large supports only; small supports analyzed more carefully below. 

Uniform null, a fixed support fraction α has limiting odd probability (1−(1−2α)^3)/2; distinctness gives uniform o(1) error. For α∈[.0009,.2] use (1), p_bad≥3α−6α²−o(1). Number supports ∼exp(n H(α)) upper; all-even probability ≤exp(−4 p_bad n). Binary entropy H(α)≤α(ln(1/α)+1). Thus
 4(3α−6α²)−H(α) ≥ α(11−24α+lnα)>0
uniform on [.0009,.2]: bracket concave, endpoint values>0. For .2≤α≤.5, odd≥α, so 4p_bad−H≥.8−ln2>0; α>.5 odd≥.5. Uniform strict margin over all α≥.001 after o(1) correction, polynomial many support-size types. Hence negative first-moment exponent.

Weighted: selected fractions among true high and low respectively a,b∈[0,1], limiting total α=pa+qb; actual α_n differs uniformly o(1). Number supports with margins ≤exp(n[pH(a)+qH(b)+o(1)]). Let A=1−2a, D=1−2b. Conditional slot type j's limiting parity character A^j D^(3−j) (endpoint marks sampled within classes, sampling without replacement contributes uniform o(1)). In particular if a>.5, type1 and3 odd probabilities≥.5 (A≤0,D²≥0,A³≤0), so total odd≥(P1+P3)/2>.45 and entropy upper ln2. If a≤.5 let b'=min(b,1−b). Type1 odd probability (1−A D²)/2≥max(a,b'), type3 (1−A³)/2≥a. Put L0=P1+P3=589/625>.9 and P3≤p L0. Then
 P1 max(a,b') + P3 a ≥ L0(pa+qb')>.9(pa+qb').
Indeed if a≥b' use L0 a; else P1≥q L0 and compare coefficients. Therefore for α'=pa+qb'≥.2, odds≥.18 and 4p_bad−ln2≥.72−ln2>0.

If b≤.5 then b'=b and α'=α. Remaining α∈[.0009,.2] excluded as above by (1) plus pH(a)+qH(b)≤H(α) (concavity). The slight .0009 vs .001 allows actual vs limiting class margins o(1). 
If b>.5, use complemented support S' obtained by toggling all low-label positions, with b'=1−b, α'=pa+qb'. Because f0=0, every slot has j=1,2,3 high entries; toggling all low labels changes parity exactly for j=2. Therefore limiting odd probability for original S equals p_odd(S')+P2−2 Pr(j=2,odd(S')). By (1) limiting p_odd(S')≥3α'−6α'^2; conditional expected S'-incidences in type2 =2a+b', so Pr(j=2,odd(S'))≤P2(2a+b'), and 2 P2(2a+b')≤(4P2/p)α' (since 4/p≥2/q). Consequently
 p_bad ≥ P2+(3−4P2/p)α'−6α'^2 ≥ P2+2.55α'−6α'^2.
For 0≤α'≤.0009, this ≥P2=.0576 whereas H(α')≤H(.0009)<4P2. For [.0009,.2], using H(α')≥pH(a)+qH(b') by concavity, 
 4 p_bad−H(α') ≥ 4P2+α'(9.2−24α'+lnα')>0
again concave bracket endpoint tests positive. Larger α' already handled. Note even near all low support and a=0, type2 slots forbid it. Thus all a,b with actual α≥.001 eliminated by uniformly strict negative exponent. Polynomial many pairs of support-margin counts, independent slots, integrate typical truth and its o(1) complement. 

For reproducibility attached arithmetic certificate verifies all elementary strict endpoint inequalities exactly by rational intervals: 
 11−24(.0009)+ln(.0009)>3.965;
 9.2−24(.0009)+ln(.0009)>2.165;
 corresponding .2 endpoint bounds>4.590 and >2.790;
 3−4P2/p>2.55; .72>ln2; 4P2>H(.0009), L0>.9, P3≤pL0. 
This is a finite analytic entropy bound, not a grid sampled maximum. No assumption that the full graph matrix is generic continuous or independent-entry.

## 3. Tree versus cyclic support: exact deterministic linear-algebra decomposition

For a nonzero vector x∈ker B with support S, each slot has exactly0 or2 vertices in S (arity3, distinct old IDs). Construct a multigraph T_S on S by adding one edge between those two selected vertices for each 2-hit slot copy. No loops (slot internally distinct), parallel edges allowed (including when third vertices differ or slots repeat). For each v∈S, its degree in T_S is precisely its full original slot degree. Isolated v∈T_S is an actual isolated original vertex. Each connected component C of T_S has indicator vector 1_C itself in ker B: every slot meeting C contributes either both selected endpoints (same pair edge, hence same component) or none. The small component includes all its original incident slots and the pair marks, with third endpoints outside S. Thus decomposition of x into sum of indicators of actual connected support components is exact.

Let K_tree be the subspace of ker B generated by all indicators of supports whose own pair multigraph is a connected tree, including isolated one-vertex supports. Here tree means connected acyclic multigraph with s−1 edges (so a double edge forms a cycle). Any x decomposes into tree components and cyclic components; subtract (GF2 XOR) indicators of its tree components to obtain y whose support has no tree components at all. This operation keeps each other component unchanged because no row pair edge connects distinct components of T_S, so pair graph of y exactly the remaining components. Every coset of K_tree in ker B therefore has an all-cyclic-components representative, including zero for trivial coset. Distinct cosets cannot be represented by same vector. This is a counting injection of cosets into potentially larger set of representatives, not assertion that those reps form a vector subspace or are unique.

A tree support of s vertices vanishes from the residual vertex set after at most s synchronous degree≤1 peeling rounds of the entire observed hypergraph. Proof: initial support leaves have full original degree1 (or isolated degree0 for s=1). At any later round, remaining rows meeting surviving support have their other support endpoint also surviving, since a row touching a previously removed support vertex was deleted along with it. Thus residual pair multigraph on remaining support is a subforest of original tree, with residual incidence degree exactly its internal pair degree. If any support vertices remain, some vertex has degree≤1 in that forest, hence deleted in next round. Other peeled vertices outside support can only remove more rows. At least one deleted per nonempty round implies full support gone within s. Thus every short tree indicator restricts to zero after R≥s rounds. No structural claim that every peeled-only kernel vector must be tree support (cyclic supports can also vanish when external leaves deleted).

Each synchronous peeling round deleting V_del vertices of degree0 or1 and its E_del incident slots yields rank drop exactly |E_del|. Every removed row has at least one degree-1 column in current matrix unique to that row; choose one per removed row, distinct across rows and absent from remaining rows. Therefore removed rows independent modulo span of the remaining rows. Remaining rows avoid removed vertices, their rank unchanged when restricting to remaining columns. Nullity drops by |V_del|−|E_del|. Also restriction from current kernel to remaining kernel is onto: any residual assignment satisfying remaining rows extends by choosing all other removed labels arbitrarily and setting one private degree-1 label per removed row to satisfy it. Reverse rounds extend simultaneously. These are exact finite identities with repeated slots and arbitrary cycles; no probabilistic rank claim.

## 4. Counting small all-cyclic supports: the quotient dimension is tight

Work conditional typical truth (or null) and small k=|S|≤ε n with ε=.001; by §2 all actual kernel supports satisfy small threshold w.h.p. If a support witness requires e≤k specified distinct slots carrying certain vertex pairs, independence and pair incidence bound show weighted probability cost ≤((6+o(1))/n²)^e times p_even(S)^(m−e) for all other slots. The witness slots themselves need not be constrained further for upper bound; if some hit three S vertices, impossible actual event but overcount harmless. Sum over injective slot assignments factor≤m^e=(4n)^e. Using (1),
 p_even^(m−e)≤exp[−k(4−ε)(3−6ε−o(1))]≤exp(−11.97k)
for all n sufficiently large uniformly and e≤k, because (4−.001)(3−.006)=11.973006>11.97. Choose pair coefficient m·(6+o)/n² ≤25/n. Thus for each specified support witness pair pattern e≤k, probability of realizing it and even all other rows ≤(25/n)^e exp(−11.97k). This includes conditional truth distribution, not merely uniform.

Every connected cyclic multigraph component on s≥2 vertices contains a spanning tree plus one additional edge distinct as slot copy (may parallel to a tree edge). Number of choices on specified s labels ≤s^(s−2) binom(s,2) by Cayley tree count (standard Prüfer encoding) and extra unordered pair; no loop. Such a record has e=s witness edges. For a support with only cyclic components, choose one unicyclic spanning witness per component; disjoint vertex sets, total e=k. Sum weights over all possible disjoint collections of such records, including empty. This bounds expectation of count Z_cyc of small all-cyclic kernel supports: each actual support has at least one record collection, union bound counts multiple witnesses harmlessly. Relax disjointness when bounding the collection weight sum by product over all individual records of (1+weight). Let
 r=25 exp(1−11.97)<.0005 .
Sum of weights of all records of size s≥2:
 binom(n,s) s^(s−2) binom(s,2) (25/n)^s exp(−11.97s)
 ≤ [s^(s−2) binom(s,2)/s!] (25 exp(−11.97))^s
 ≤ (1/2) r^s,
using s!≥(s/e)^s. Hence
 E Z_cyc ≤ exp(r²/[2(1−r)]) =: C_cyc <∞.                    (2)
Uniform conditional typical labels, arbitrary n (s range truncated; extend geometric upward). On no-large-kernel event, every representative of §3 is small. Thus
 2^{ν−dim K_tree}≤Z_cyc.
Together with (2), Markov and §2 prove ν−dim K_tree=O_P(1) (indeed P(ν−dim K_tree≥h)≤C_cyc 2^−h+o(1)). Since empty support always one, refined bound (C_cyc−1)/(2^h−1)+o(1) for h≥1 also follows. We do not claim the quotient identically zero w.h.p.: cyclic parallel-edge witnesses have small but nonzero expected count at fixed c. As all K_tree generators vanish in final core, restriction surjectivity gives ν_core≤ν−dim K_tree=O_P(1). This is stronger than merely ν_core/n→0 and is proved without assuming a random-core configuration law or matrix entry independence.

## 5. Long tree support counting and density from finite rounds alone

For connected tree-support of size s≥2, witness pair pattern is a labeled spanning tree with s−1 distinct slot rows. Count with same probability bound:
 E X_s ≤ binom(n,s) s^(s−2) (25/n)^(s−1) exp(−11.97 s)
       ≤ (n/25) r^s/s²,
where X_s counts actual kernel supports whose own pair graph is a tree of size s, and s≤ε n. We use tree pattern as witness only; additional pair slots may be present in overcount, no problem. For every fixed R≥1, conditional typical-label expected # small tree supports of size>R is ≤(n/25) r^(R+1)/(1−r) (drop s²). Larger tree supports absent w.h.p. by §2. Isolated single-vertex support sizes1 excluded from this tail.

Let ν_R be nullity of actual R-round residual. Restriction from full kernel onto it onto (§3). Let K_{≤R} span tree kernel indicators of size≤R; these vanish on residual. Hence
 ν_R ≤ν−dim K_{≤R} ≤ (ν−dim K_tree)+#tree supports of size>R.
Because adding one generating vector increases dimension≤1. Combine tight quotient, tree tail expectation and large-support exclusion:
 for every fixed η>0,
 limsup_{n→∞} Pr(ν_R/n>η) ≤ (2/(25η)) r^(R+1)/(1−r),
taking quotient term η/2, Markov tail at η/2. This tends to0 as R→∞. This is the core bridge: we never needed global convergence of the random 2-core size or interchanges between R→∞ and n→∞ beyond explicit tail control.

For finite R, rank identity in §3 gives
 ν/n = (1−n_R/n)−(4−m_R/n)+ν_R/n,
where n_R,m_R actual number remaining old vertices/slots. The finite-round tree law (proved independently in B3; recalled here) has λ=12, cavity probabilities x_0=1,x_{r+1}=1−exp(−12x_r²). On a local incidence tree, a vertex-to-parent-factor message at step r means at least one other factor supported by both peer messages at r−1; other factor count Poi12, hence recursion. Vertex retained at round R iff at least2 incident factors pass both peer x_(R−1) messages, so
 v_R=1−(1+12x_(R−1)²)exp(−12x_(R−1)²),
 e_R=4 x_R³ for residual slot density (actual slot retained iff all three endpoint cavity messages at R true). Fixed-count local convergence and empirical paired-root concentration hold for both original laws from balanced incidence and bounded atoms (bounded-depth population truncation, independent unexposed slots rare-event Poisson counts, fresh collisions o(1), independent peer branch untyped shape even conditional labels). R fixed before n→∞; thus n_R/n→v_R,m_R/n→e_R in probability. No infinite peeling convergence assumed. 

x_R monotone decreases from1 to largest fixed point x of F(x)=1−exp(−12x²) (monotone F; any other fixed point ≤1 bounded above by each iterate). In particular x≈.9999938548814 (not the small unstable/zero branches). Define a_R=1−v_R−4+e_R; as R→∞ tends θ=1−v−4+e, with v=1−(1+12x²)(1−x), e=4x³. Simplify θ=(1−x)(8x²−4x−3). For an arbitrary desired error tolerance, first choose R large so a_R within tolerance of θ and probability tail bound for ν_R/n arbitrarily small; at this fixed R let n→∞, lower ν/n≥a_R−o_P(1) and upper ν/n≤a_R+ν_R/n+o_P(1). Then take R→∞ (explicit Markov factor). This proves ν/n→θ in probability. Equivalently one may formalize via limsup/lower for every fixed tolerance; no diagonal assumption of complete core peeling.

## 6. Numeric and statistical consequence

All exact constants verified by attached BigInt interval certificate scale10^24, display at10^18. It checks all large-support margin endpoint inequalities and the positive small-support exponent slack, r<1/2000, and encloses largest fixed point using bracket [0.99999,1] (F(lower)>lower, F(1)<1), derivative≤.001 on that bracket from 24 exp(−12 lower²), monotone iteration with outward interval recurrence. Other fixed points cannot exceed bracket's unique root because start1 iterates into bracket. Simplified θ avoids cancellation. Certified:
 x∈[.999993854881416706,.999993854881416707],
 θ∈[.000006144665435360,.000006144665435361],
 isolate density e^−12∈[.000006144212353328,.000006144212353329],
 difference∈[.000000000453082032,.000000000453082033],
 r≈.000430258582601091,
 exponent in (2)≤.000000092601066355.
Thus original rank statistic is overwhelmingly dominated by isolated labels, with much smaller but positive peeling contribution. As an independent check, every isolated vertex contributes one kernel dimension; a single actual slot containing j degree-1 vertices contributes max(j−1,0) independent even-parity choices on those private coordinates, disjoint across slots and from isolates. Slot-rooted local law has each endpoint excess zero with probability e^-12 independently, so degree-one leaf contributions density 4[3(e^-12)^2(1−e^-12)+2(e^-12)^3]=12 e^-24−4 e^-36, consistent with displayed extra beyond isolates (not asserted equal to all extra).
A direct statistical rank-separation corollary: for any fixed δ>0, any shape-output law supported on binary incidence nullity ≥(θ+δ)n has TV→1 from either target because target rank density proven above. In the original rank-target comparison, if an input has nullity≥(n−6)/10 and output can add at most (1/10−θ−δ)n independent row directions (after invertible alignment), its output retains such excessive nullity eventually (adjust halve δ to absorb constant −6/10). This only sharpens the available rank statistic and does not construct or analyze a new worst-case reduction or claim anything about efficient solutions.

## 7. Native controls (exact deterministic identities, finite random ranks)

replay.js independently samples actual uniform and weighted fixed triple slots; exact GF(2) rank via BigInt XOR pivot basis (low-bit pivots). For small stocks enumerates every binary vector, verifies kernel support component indicators, removal of tree components leaves cyclic-only representative, count of cyclic reps≥2^(ν−tree span rank), every tree indicator of size≤R vanishes upon actual R-round peel, finite rank-nullity identity and quotient bound; actual final core rank exact. Default 288 stocks n5,6,8,10 at densities .5,1,4 both laws; 1,934 kernel vectors enumerated, 2,816 actual components and 1,934 quotient representatives checked, core nullity up to2 in these small stocks. Larger exact matrix ranks 36 stocks n100,500,1200 c1 and4; all exact rank-drop identities, c4 small stocks all nullity0 (expected isolate counts tiny). Density c1 included solely to test deterministic peeling algebra outside c4 theorem, not extending probability bound. Four separate n200k peeling-only census stocks c1 and4 (both laws), no huge matrix rank claim; c4 null/weighted free contribution1/0, consistent with expected ~1.23 isolatelike free vertices at this size but not empirical high-precision evidence. Arithmetic certificate independent strict entropy/series/fixed-root proof. All proof statements about finite-round density and tight quotient derive mathematically, not from the small random samples.
