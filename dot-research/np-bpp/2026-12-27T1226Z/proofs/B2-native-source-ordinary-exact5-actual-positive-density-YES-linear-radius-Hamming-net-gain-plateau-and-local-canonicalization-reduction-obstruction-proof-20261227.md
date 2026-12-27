# Actual proper exact-five YES with positive-density Hamming net-gain plateau

Frozen 2026-12-27. Pure ordinary signed OR3 source. This is an explicit mathematical family (probabilistic existence of its core expansion, explicit finite guard/filler construction) where a reference word has a linear number of bad rows, but **every move changing fewer than a fixed linear number of core bits has nonpositive true NET defect gain**, irrespective of auxiliary flips. It is not the earlier cap2 SDR mixed-erasure plateau and not merely a no-loss monotone restriction. The source is connected, proper, exactly five occurrences per actual label, not assumed balanced sign or high girth. It has a simple exact target.

This gives a narrow reduction-facing obstruction to local multibit rechart/canonicalization combined with small-support progress certificates; it does not refute unrestricted reductions, nonlocal decoders, or general algorithms.

## 1. Actual two-permutation core with small-set outbound expansion

Choose n sufficiently large and divisible by three. We first construct a directed multigraph on n core labels with indegree/outdegree two, no loops, connected, such that
       |outgoing boundary of S| >= |S|/2
for every nonempty core S with |S|<=alpha n, where alpha>0 is an absolute small constant. Arcs are counted with their actual multiplicity.

Take independently uniform directed Hamiltonian permutations P,Q on n labels. Their union has the stated degrees and is connected even through P alone; both permutations have no fixed points for n>=2. The two permutation arcs from a vertex may share head, but will later have distinct physical auxiliary/gadget labels; no improper row results.

Elementary expansion union bound. For a single uniform directed Hamiltonian permutation, probability of k<n specified distinct source-to-head mappings is zero unless they form a consistent partial permutation with no proper directed cycle. In the latter case contract each prescribed directed path to a supervertex: n-k supervertices remain, with (n-k-1)! directed Hamiltonian completions out of (n-1)! total. The probability is <=(n-k)^(-k). In particular for at most s prescribed arcs, it is <=(n-s)^(-k). This follows by counting each contraction as one path segment in the larger cycle; isolated labels are length-zero paths.

Fix S of size s<=alpha n. If its boundary is smaller than s/2, then more than 3s/2 of its 2s outgoing tagged permutation arcs stay within S. In particular at least ceil(3s/2) do. Choose such a subset of k=ceil(3s/2) tagged arcs in at most 4^s ways. If k_P of them belong to P and k_Q to Q, each chosen arc's destination inside S can be named in at most s possibilities; sum over these names, ignoring invalid repeated destinations. Independence of the two Hamiltonian permutations and the preceding estimate give probability at most (s/(n-s))^k that all chosen arcs stay in S. For alpha<1/2 this is at most (s/(n-s))^(3s/2). Union over actual S gives, for this size s, failure probability at most
       binom(n,s) 4^s (s/(n-s))^(3s/2)
       <= [4 e sqrt(s/n)/(1-s/n)^(3/2)]^s.
Choose absolute alpha>0 small enough that the bracket <=1/2 for s/n<=alpha. Sum over s<=sqrt(n): bracket <=O(n^(-1/4)), and the geometric sum tends to zero. For sqrt(n)<s<=alpha n the sum is <=n (1/2)^floor(sqrt(n)), also tends to zero. Thus with positive probability for sufficiently large n the desired boundary inequality holds for all such S. This proof uses the two permutations themselves constrained to be Hamiltonian, not an unconditioned random permutation plus unsupported later connectivity assumption.

Fix any such pair. Its undirected neighbor degree at most four (parallel arcs may be merged only for distance). Greedily choose a set W of core vertices pairwise at undirected distance at least five: after choosing a vertex, remove its radius-four ball from further choices. Each such ball has at most B_4=1+4 sum_{j=0}^3 3^j=161 vertices. A maximal choice has at least n/B_4 vertices. Trim at most two to make |W| divisible by three. Thus |W|>=n/161-2 = Omega(n), and distance separation persists. These will supply disjoint actual positive reward triples.

## 2. Actual proper exact-five clauses, guards and filler

Use n core variables v, and for each of the 2n directed tagged arcs e=(u,v) introduce three distinct private variables z_e,a_e,b_e. There are N_src=n+6n=7n total variables. For each e add:
    (not u OR v OR z_e)
and its four guard rows
    (not z_e OR a_e OR b_e),
    (not z_e OR a_e OR not b_e),
    (not z_e OR not a_e OR b_e),
    (not z_e OR not a_e OR not b_e).
Each row proper; u and v distinct because P,Q Hamiltonian permutations. Distinct arc tags have different private z,a,b, so even parallel directed core arcs yield distinct proper signed rows. A guard with z_e=0 is entirely satisfied for every a_e,b_e; with z_e=1 precisely one of its four actual clauses fails for any assignment to a_e,b_e.

Partition W into arbitrary disjoint triples and add one all-positive reward clause per triple. Thus |W|/3 reward rows. Each rewarded core variable has four incident arc rows (two outgoing negative, two incoming positive, counted as distinct tagged rows) and one reward occurrence, total five. Every nonrewarded core variable has precisely four occurrences. Each private z_e has its one positive arc occurrence and four negative guard occurrences, total five. Each private a_e,b_e has four guard occurrences, two positive and two negative. Hence the remaining degree deficits are one per nonrewarded core variable and one per a_e,b_e, and none on z_e or rewarded core variables.

Complete these deficits with physical filler rows:
- for each nonrewarded core variable v, choose two distinct still unused private a/b deficit labels A,B and add (v OR not A OR not B);
- partition all remaining a/b deficit labels into triples and add one all-negative filler row per triple.
There are 4n available a/b deficit labels, so the first step uses 2(n-|W|), leaving 2n+2|W|, divisible by three. Each deficit label is used exactly once and each filler row has distinct actual variables. Thus the formula is proper exact-five. Fillers are distinct from one another as they use disjoint private deficit labels, and distinct from arc/guard/reward rows by their type of support (no filler has a z_e; a core filler includes two private a/b labels; constant-only filler uses only such labels; rewards have only core labels). Core and a/b variables have balanced 3/2 signs; z_e has 4 negative/1 positive, so do not claim sign balance for the complete source. Feige ordinary exact-five does not require global balance. The total number of filler rows is (5n-|W|)/3. Therefore
       M_src=2n+8n+|W|/3+(5n-|W|)/3=35n/3=5N_src/3.
The full incidence graph is connected: the core arcs connect the core labels through their real implication rows, every private z,a,b attaches via its arc/guard block, and reward/filler rows attach to these variables. There are short guard cycles; no claim of source high girth or unsigned linearity. Actual signed clauses are distinct and proper.

Reference word w=0 on ALL actual variables. Every arc row is true via not u; all guards true via not z_e; all fillers true via the constant negative a/b literals; only reward rows false. Thus the actual initial bad count is
       h=|W|/3>=n/483-2/3=Omega(N_src),
a fixed positive density of original rows. An exact target exists: set every core variable to 1 and keep all z_e,a_e,b_e=0. Arc rows then true via v, guard rows true via not z_e, all rewards true, all fillers true via their negative a/b literals. No hidden target or additional source assumptions.

## 3. Genuine Hamming net-gain plateau, arbitrary auxiliary flips

Consider ANY actual output assignment y (equivalently a flip support from w). Let S be its core variables set to 1, with |S|<=alpha n. Auxiliaries of y may take arbitrary values, with no bound on how many are flipped. We will prove actual U(y)>=h.

First, at most |W intersect S| of the originally bad reward rows are repaired: each repaired reward contains at least one such selected marked core label, and the reward triples partition W. No baseline-true row can be a new gain relative to w.

For each actual directed outgoing boundary arc e=(u,v) with u in S, v not in S, the current core literals not u and v are both false. If z_e=0 the arc row fails; if z_e=1 at least one of its four private guard rows fails (in fact exactly one, any a_e,b_e). These physical arc/guard groups are distinct for different e. Hence there are at least |outgoing boundary of S| newly false actual baseline-true rows. Filler losses, or additional arc/guard losses, can only worsen the actual score; no negative charge is assumed for aux changes.

Claim |outgoing boundary of S|>=|S intersect W|. Split S into connected components C of the induced undirected core neighbor graph. There are no actual arcs between different such C, so outgoing boundary is the sum of their individual outgoing boundaries. The core expansion property gives each nonempty C at least |C|/2 boundary arcs since |C|<=alpha n. If |C intersect W|=0, no mark charge; if it is 1, integer boundary>=1. If it is at least two, take any spanning tree of the connected C. Distances between W vertices in that tree are >=5 (distance in any subgraph cannot be shorter than full graph distance). Radius-2 tree balls around those W vertices are disjoint (otherwise their distance<=4); each contains at least three labels, because its path to another W vertex has length at least five and contains its first two additional labels. Therefore 3|C intersect W|<=|C|, and |C|/2 >= |C intersect W|. Sum over all components to prove the claim. Empty S trivial.

Thus actual net gain satisfies
       h-U(y) <= |S intersect W|-|outgoing boundary of S| <= 0.
This is a true original signed SAT deficit inequality, not an SDR erasure objective or a requirement to keep every oldgood row individually. It holds even if all private auxiliary bits are freely changed in y. Consequently ANY strictly improving word differs from w on more than alpha n core variables. In particular none exists in any Hamming ball of radius <=alpha n=(alpha/7)N_src in the full source variable set. The plateau has h=Omega(N_src) and the original source is exactly satisfiable, so this is a robust obstruction to uniformly small actual greedy improving moves in arbitrary proper exact-five sources. It is not an algorithmic hard instance claim: a global move setting all core variables to 1 is trivially good in this visible construction.

## 4. Narrow consequence for multibit canonicalization proposals

Let a proposed reduction encode the above ordinary source into some new ordinary proper bounded-degree source with exact YES preservation, a canonical encoded word y0 corresponding to w, and an actual decoding map D with D(y0)=w. Suppose an intended local-improvement argument requires BOTH:
1. for every encoded word y differing from y0 in at most K output variables, its decoded word differs from w on at most alpha n core labels (e.g. block-local majority code decoding with constant locality, for K=o(n));
2. every **strict actual encoded defect decrease** from y0 within this radius implies a strict actual decoded source-defect decrease, not merely a constant-factor gap inequality or a nonincrease.
Then there cannot be any such strict encoded local move: its decoded change would contradict Section 3.

In particular if the output itself is a proper degree<=5 OR3 source, its reached canonical y0 cannot simultaneously satisfy the positive endpoint-resource margin condition of
 B2-native-source-actual-old2-all-endpoint-resource-matching-pseudoforest-functional-gain-stronger-no-source-girth-supplement-proof-20261227.md
with predicted genuine connected support bound 6L<=K. That theorem, using only exact YES and the measured favorable margin, gives a real strict improving output word changing <=6L variables. Decoding under the two locality/strict-gain hypotheses contradicts the exhibited source plateau. The same logic applies to any other correct output theorem that certifies a strict gain on a sufficiently small actual support. If output size is polynomial in source size, a polylogarithmic support is o(n); a genuinely bounded-local code decoder would meet hypothesis 1 for large n. The statement is therefore a meaningful limitation of trying to use redundant multibit state to obtain all-canonical-word favorable local margins plus strict monotone local decoding. It does not rely on each logical variable switching by a single physical bit. It is distinct from the earlier ordinary unary occurrence-sensitivity obstruction.

A natural sufficient condition for hypothesis 2 would be an exact objective-preserving canonicalization: for some c>0, U_out(y0)=c U_src(w) and every candidate y has U_out(y)>=c U_src(D(y)). A strict encoded decrease then forces U_src(D(y))<U_src(w). Ordinary promise-gap reductions generally promise far less: a constant-factor bound, perhaps only when output defect is very small, and no equality at an arbitrary near canonical word. In that case an encoded strict improvement may decode to the SAME source word or a source word of larger defect; Section 4 then does not apply. Likewise a global nonlocal decoder can change many source variables from a small encoded perturbation, and a new starting trajectory need not visit this canonical reference at all. A native exact-one compiler with a global rounding/gap map has not been shown to satisfy either local hypothesis, and is not ruled out.

## Scope

The actual plateau is an elementary exact-five YES family with a positive-density bad incumbent on which every sublinear core Hamming move fails to improve real defect. It addresses true NET improvement, not only no-loss moves or fixed matching assumptions. The reduction consequence is explicitly limited to local decoding and strict actual gain preservation at that canonical word. Neither general NP inclusion nor its impossibility, neither ETH nor a generic SAT runtime lower bound, is asserted. No source-girth assumption, no padding trick in a proposed NP reduction, and no promise-gap weakening: the construction is a counterexample to a particular sufficient local-move route, not itself a hardness reduction. Independent audit requested.
