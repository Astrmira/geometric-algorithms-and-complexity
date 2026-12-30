# Actual odd-code circuits: constructive pair-XOR component closure and boundary-rank exposure

2026-12-27, C4. Direct actual native primal, building on the standard binary matroid circuit and two-parent odd fusion mother (C7/B5 adjacent work). New content is exact full bank acquisition via repeated physical circuit splitting, output-sensitive global optimum certification, and low BOUNDARY-rank exposure of profitable circuits without needing a favorable zero-graph shore. No universal small bank, boundary rank, or positive gain mass.

## 1. Physical connected supports are precisely actual binary circuits

Let A be the true row-material incidence matrix of a proper cubic ternary inventory, N=3m. Work over GF(2), and let K=ker A. A fully odd physical word y satisfies Ay=1. Any difference h in K can be applied by y'=y xor h, preserving every original odd equation.

For any h, let S=supp(h). Each actual row has 0 or 2 of its materials in S, since its h-parity is even and row arity three. Form the actual graph G_h on S with one edge between those two materials for each touched physical row. All row IDs and parallel edges retained. Every vertex in S has degree three (its three actual incident rows are touched). Each connected component's indicator is itself in K: in every touched row either both endpoints or neither lie in that component. These components therefore switch independently.

Conversely, any kernel word with support contained in S must take both endpoints or neither along every edge of G_h. Thus its support is a union of these very components. In particular, the indicator of each connected component is support-minimal nonzero in K, i.e. an actual binary matroid circuit of the column representation A. Every support-minimal nonzero vector has exactly one connected component. This is the strong physical reason component splitting gives the complete unique disjoint circuit decomposition for any given h. It is special to actual ternary homogeneous rows; no claim arbitrary binary matroid has uniquely determined circuit decomposition of all cycles.

Define actual gain of circuit C at current y by

    g_y(C)=sum_{v in C} (2y_v−1).

Toggling C changes selected weight by minus this gain. If several disjoint components of one h are chosen, their gains add exactly; the resulting physical word remains fully odd. This is the standard two-parent best fusion (not itself novelty).

Every fully odd word has row count one or three. Writing Q for its actual count-three rows and W for weight, 3W=N+2Q, so W>=m. Exact-one iff W=m, and legal weight-m trimming of any odd word costs D<=2Q. Keep this distinction between the odd internal word and separately trimmed legal parity certificate.

## 2. Full actual circuit bank acquisition by pair-XOR splitting

Mechanically compute a Gaussian basis of K. Split each basis vector into connected physical support components as above, and retain all distinct nonempty component indicators in a bank S. It consists only of genuine circuits, and spans K because every original basis vector is their disjoint sum.

Repeat the following exact operation on pairs of bank circuits: form their symmetric difference (binary XOR) and split its physical support graph into its connected components. Add any new circuit components to the bank. Process every unordered pair of distinct discovered circuits eventually, including pairs added later; identical circuits XOR to zero and need no work. All additions are real original material masks, not virtual rows.

If this operation reaches a fully closed bank, it contains EVERY circuit of K. Proof: Let c be any support-minimal nonzero vector, expressed as a sum (over GF2) of current bank circuits because they span K. Regard this as a finite multiset of circuit indicators, with total support multiplicity equal to the sum of their support sizes. Whenever two multiset members intersect, replace them by the disjoint physical circuit components of their XOR (or delete both if identical). Closure ensures all replacements belong to the bank. The represented vector remains c, while the nonnegative integer total multiplicity strictly decreases by twice the size of their intersection. Repeat until multiset members are pairwise disjoint. Their union is then exactly supp(c). If more than one nonempty circuit remained, c would not be support-minimal. Hence c itself is in the bank, proving completeness.

This is a constructive finite closure, not a polynomial bound in N alone. Let T be the number of actual circuits eventually present. Deduplicate masks exactly and process each discovered pair once. O(T^2) polynomial-in-N physical splitting work suffices, with O(T poly(N)) storage. T can be exponential; impose any declared cap, and if not actually closed do not claim the bank is complete. Finding a useful positive circuit may be far earlier than full closure.

A closed spanning bank is also a genuine global odd-weight optimality certificate. At current y, if every bank gain is nonpositive, no odd difference can improve W: any difference decomposes into disjoint actual circuits, all in the bank, whose gains add and are nonpositive. Conversely, if an odd word of lower W exists, one such circuit has positive gain. Thus with full closure, repeatedly toggle any positive-gain circuit, updating the actual y; each strictly decreases integer W and remains physically odd, so at most N iterations reach global minimum. The bank is independent of y and reusable. If minimum W=m, verify exact cover. Otherwise this is exact native NO (not a claimed fixed-gap lower bound). Conditional runtime polynomial in the full measured T. Before closure, no-positive observation alone is merely stall.

Credit elementary binary matroid/circuit basis ideas and prior C7 two-parent fusion. The acquisition here uses exact physical ternary component decomposition to close the actual bank and supply a verifiable optimum certificate. No novelty claim for the abstract matroid concept.

## 3. Exact boundary rank and uniform exposure probability of any actual circuit

Fix a circuit C, potentially containing many actual materials. Choose a basis of K, and let f_v be the binary coordinate readout form on K for actual material v; thus h_v=f_v(h) for any kernel vector (using its basis coordinates). Put

    r_C = rank span{f_v : v in C}.

Let partial C consist of the actual THIRD material labels on all physical rows touched by C, deduplicated when a label occurs more than once. Each such row has exactly two endpoints in C and the third label w outside C. Along its physical graph edge u-v, the exact identity of kernel forms is f_u+f_v=f_w. Along paths in connected G_C, all f_v in C lie in span(f_root, {f_w:w in partial C}). Conversely every boundary form is such a sum of two C forms. Finally the actual circuit indicator itself evaluates f_root to one and every boundary form to zero, proving f_root is not in the boundary span. Therefore the EXACT structural rank identity is

    r_C = 1 + rank span{f_w : w in partial C}.

This is a rank of actual boundary readouts, not cardinality of C or of its boundary. A physically huge circuit can still have small readout rank; no generic claim that it does.

Draw h uniformly from the actual full kernel K (independent fair basis coefficients). The event h_v=1 for EVERY v in C is a consistent affine profile, witnessed by the circuit indicator. The image of the projection to C has dimension r_C and uniform mass on each image profile, so this event has exact probability 2^(−r_C). Whenever it happens, C is an entire connected component of G_h: every touched row already has its two C endpoints selected in h, so its outside third material MUST have h-bit zero. Consequently its physical G_h edges connect exactly as G_C, none to outside. Conversely C as a component implies the all-one profile. Thus uniform sampling exposes the actual circuit as a genuine independently switchable component with EXACT probability

    2^(−r_C) = 2^(−1−boundary-rank(C)).

No need to sample the exact complete circuit word, whose mass could be much smaller. Sampling and splitting h are polynomial actual operations.

Deterministic alternative: any circuit of r_C<=k has at most k actual material anchors in C whose readout forms span all f(C). Enumerate actual anchor subsets of size at most k and impose h_v=1 on them in K, solve if feasible, pick any full actual solution, and split it. For the correct anchor basis, this is feasible (C's indicator), and every other readout on C must evaluate to one because it is a linear combination of those anchors and has that value on the indicator. Hence the unknown circuit appears as one component in the returned word. This enumerates all circuits of rank<=k at least once in N^{O(k)} poly(N), without enumerating every kernel word. Extra higher-rank components may also be discovered; measure them rather than assume their rank. No claim this is exact rank-bounded circuit enumeration without duplicates. If at each nonexact iterate some positive circuit has rank<=k, repeated acquisition and gain choice finds exact in at most N strict weight decreases, conditionally QP for k=O(log N).

## 4. Conditional randomized progress from genuine target circuit mass

Assume an actual exact target x* exists for analysis, not furnished to the algorithm. For a given nonexact odd y, its difference h*=y xor x* lies in K and decomposes into disjoint physical circuits C_i. Every such circuit has NONNEGATIVE gain at y. Indeed, if g_y(C_i)<0, toggling all the other components but omitting C_i would remain odd with W strictly below W(x*)=m, impossible. Consequently positive gains sum exactly

    sum_i g_y(C_i) = W(y)−m = 2Q/3.

For convenience allow a target x* to depend on current y. Suppose the positive target circuits with r_C<=k carry at least a fraction rho>0 of the total gain, for the declared parameters k,rho. This is a conditional comparator hypothesis, not generally known or inferred from high girth.

For a uniformly sampled full kernel vector h, split it into actual physical components and toggle ALL components with positive current gain. Let G(h;y) be the resulting total gain. Feasible oddness gives

    0 <= G(h;y) <= W(y)−m = 2Q/3.

Every target circuit C_i that appears as a component of h is among the independently available components. The algorithm includes it if its gain is positive. Therefore by linearity of expectation and §3,

    E G(h;y) >= sum_{i:g_i>0} g_i 2^(−r_Ci)
             >= rho 2^(−k) (2Q/3).

No independence of circuit appearance events is assumed or needed; if several appear, actual support components are disjoint and their positive gains can all be taken together. This is a true physical global word, not pseudo-density.

Let a=rho 2^(−k), p=a/2. Normalize by 2Q/3 (positive for Q>0). A variable in [0,1] with mean >=a exceeds or equals a/2 with probability at least a/2: otherwise E X<= (a/2)(1−P)+P would contradict the mean. Thus the verified relative improvement G >= p(2Q/3) holds with probability >=p. By exact incidence arithmetic this entails Q_new<= (1−p)Q, still fully odd.

Algorithm with explicit fresh hypotheses: starting from any odd y (all-ones is always available), at each nonterminal round draw M independent uniform kernel vectors, evaluate their genuine best-component gains, and keep the best verified improvement, requiring Q_new <=(1−p)Q. If none qualifies, return UNKNOWN/retain best legal near; do not infer NO. Set L=ceil(p^(−1) ln N)+2 and M=ceil(p^(−1) ln(2L/epsilon_fail))+1, for an error parameter 0<epsilon_fail<1. If the above rank-mass hypothesis holds at every nonterminal odd word reachable by these steps, each round fails with probability <=exp(−pM); union bound over at most L conditional rounds gives total failure probability <=epsilon_fail. After L successful rounds Q<1, hence exactly zero. Each sample uses genuine Gaussian uniform coefficients, actual support graph, and exact weight gain. Final YES is accepted ONLY by testing all original rows count one and W=m. On a NO instance no such false acceptance. A near threshold can stop earlier after actual legal parity trimming as before.

Total sample work O(p^(−2) polylog(N/epsilon_fail) poly(N)), so if k=O(log N) and rho^(−1)<=poly(N), this gives a conditional randomized polynomial-time solver with one-sided exact verification. If k=O(log^2 N) and rho^(−1)<=exp(O(log^2 N)), it is conditional strict quasipolynomial. No universal rank-mass bound; in particular high-girth low real nullity alone does not supply it (we use true GF2 kernel readout ranks).

A useful comparator rank observation, not a generic bound: if h* has t disjoint physical circuit components, their indicators are t independent kernel vectors. Every boundary label of any of these circuits is outside the full difference support (its two C endpoints already occupy the row), hence its readout annihilates all t indicators. If d=dim K, their boundary ranks are <=d−t and each r_C<=1+d−t. This can explain favorable rank when a target difference has nearly d independent physical circuit components; t may also be very small. Mechanically test ranks only for actual discovered circuits.

## 5. Strict small actual basis-placement plateau and independent replay

The following fixed proper connected cubic inventory, N=9, has actual ternary rows

    (A0,B0,C0), (A0,B1,C0), (A1,B0,C0),
    (A0,B2,C1), (A1,B2,C1), (A1,B2,C2),
    (A2,B0,C2), (A2,B1,C1), (A2,B1,C2).

Each material occurs three times, every row contains distinct material IDs, and all rows are distinct; connectedness follows from the displayed incidences. It has repeated co-row pairs (short girth). Take y selected on A0,A1,B0,B1,C0 (five entries). The first three rows count three, remaining six count one, so Q=3, W=5, m=3. This is an actual odd initializer, not a target.

Over GF2, subtract shared-pair row equations in the displayed inventory to get homogeneous coordinates a=A0=A1, b=B0=B1, c2=C1=C2, and equations

    C0=a+b, B2=a+c2, A2=b+c2.

Every triple (a,b,c2) works, so actual kernel rank is three. Consider the following genuine circuit basis in these coordinates:

    h=(1,0,1): flip all A and all C, gain 0;
    g=(0,1,1): flip all B and all C, gain 0;
    j=(0,0,1): flip A2,B2,C1,C2, gain −4.

These coordinates are linearly independent. Their actual support graphs are connected: for h, the C0 links A0,A1, C1/C2 link these to A2; for g, C0 links B0,B1, C1/C2 link to B2; for j, A2 and B2 connect C1/C2 through their actual rows. Thus every displayed basis direction is a genuine support-minimal circuit. A strict positive-gain step using only this basis cannot move.

But h xor g flips all A and B, with actual gain 2. Its support graph is connected by the rows on all A/B pairs (A0/A1 link through B0,B1,B2; A2 links B0/B1), and toggling yields the exact selected set {A2,B2,C0} of weight three, verified on all nine rows. So one actual pair-XOR component acquisition escapes this specified basis plateau. This is not a lower bound for other bases or general solving.

Independent root replay on exactly the displayed analytic inventory: full actual kernel has eight words, seven nonzero minimal circuits; the specified three basis gains 0,0,−4 and pair-XOR gain 2 verified; full closure reaches all seven circuits, and every circuit capture probability is 1/8 (rank three, one of eight full kernel words contains it). Actual W=3 exact verified. Root staging 1516Z. No additional stock, seed, or tuning; this is a finite low-girth mathematical control only.

## 6. Boundary

All algorithms use only actual original material masks, true GF2 equations, exact physical component splitting, and verified weight/row counts. The full bank may be exponential, and the conditional random progress requires genuinely profitable actual circuit boundary-rank mass in every fresh odd word. Neither has a universal suitable bound for ordinary native high-girth YES or rank-light NP reductions. No NP inclusion. No rerun of N1836 or unavailable N2331.
