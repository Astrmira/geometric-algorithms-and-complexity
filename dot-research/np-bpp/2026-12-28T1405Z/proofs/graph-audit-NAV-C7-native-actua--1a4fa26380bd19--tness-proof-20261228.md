# Exact legal soft parity optimization on measured read-two actual label factors

2026-12-28. Graph/NAV/C7. New off-odd resource-matching backend. Unlike the earlier read-two matching solver that enforces retained exact-one local truth tables and then minimizes physical weight, this method optimizes the actual retained PARITY DEFECT under the exact physical legal weight upper bound, allowing arbitrary nonodd assignments of the represented label bits. No global odd phase is presumed after reconstruction. NAV and C7 independently confirmed distinct scope. No universal small rank/read-two/pay condition or new raw stock.

Primary exact-matching credit: Mulmuley, U. Vazirani, V. Vazirani, "Matching Is as Easy as Matrix Inversion", STOC 1987, full authors' PDF https://ics.uci.edu/~vazirani/MVV.pdf , section 6(a), Theorem 4 gives randomized exact red-edge matching. The self-contained finite-field Pfaffian coefficient version below directly handles our polynomially bounded integral combined resource; it uses standard matching expansion and polynomial identity testing, no claim of deterministic exact matching or a new general matching algorithm.

## 1. Actual represented material bits, exact legal weight, and effective parity factors

Start with a verified target-covering affine readout chart of a proper square cubic actual inventory, N physical material and row IDs. Every physical material bit is either a verified constant or a literal of one of a finite dictionary of label-evaluation bits y_l, with its actual affine offset. For example this comes from grouping equal nonzero normals on the full or target-safe restricted odd phase chart. Every actual exact target in the covered scope gives some genuine chart phase and hence one assignment of these label bits. In the optimization below we allow independent label assignments, NOT necessarily evaluations of one common linear phase. Nevertheless every resulting physical word is well-defined by the same literal reconstruction and is checked against original actual rows. Target existence coverage is the required input property, not a claim that arbitrary label assignments lie in the chart.

For each unfixed label, count its actual material occurrences x=y and x=1-y. Its contribution to physical selected weight is

    n_1(l) + (n_0(l)-n_1(l)) y_l,

where n_0 counts uncomplemented and n_1 complemented occurrences. Flip the label variable if its coefficient is negative. In the resulting bits z_l,

    W = W_0 + sum_l omega_l z_l,
    omega_l = |n_0(l)-n_1(l)| >=0,

where W_0 includes actual constant-one materials and min(n_0,n_1) per label. All integer coefficients count original distinct physical material IDs once; W_0+sum omega_l<=N. This transformation is only a literal coordinate choice, update every row's affine parity offset exactly.

For each retained ORIGINAL actual row r, its B2 parity defect is the bit

    s_r = (sum_{i in row r} (1+x_i)) mod 2
        = a_r + XOR_{l in L_r} z_l,

where a_r includes actual constants and offsets, and L_r contains exactly the label indices occurring an odd number of times in that row's three literals. Thus repeated label parity contributions cancel, fixed labels removed, and |L_r|<=3. Its counted defect is the real 0/1 value of s_r even for nonodd reconstructed words. Any paid original rows are omitted from the optimized defect but their actual owner count P is recorded, each at most one future defect. Empty support rows contribute their exact constant bit.

Group retained rows with the SAME effective nonempty parity support L, even if their offsets differ. Let p_L=XOR_(l in L) z_l. If there are t_0 rows of offset zero and t_1 of offset one, the real number of defects in that group is t_1 when p_L=0, t_0 when p_L=1. Choose b_L to be a minimizing parity (either if tie), w_L=|t_0-t_1| and constant cost min(t_0,t_1). Its exact contribution is

    min(t_0,t_1) + w_L d_L,  d_L = p_L XOR b_L.

Groups of weight zero can be discarded from the incidence structure after retaining their constant cost. This grouping is for the actual SOFT parity objective, not intersecting exact-one tables or ignoring individual rows. All multiplicities stay in the constants/weights. Thus

    D_ret = D_0 + sum_L w_L d_L,

with 0<=D_0+sum w_L<=number retained rows<=N.

Assume the measured EFFECTIVE parity-factor bank of positive weight is READ-TWO: every remaining label occurs in at most two such distinct factor supports. This is tested exactly after grouping and fixed-label substitutions; it is not the original physical variable degree, which is three. A label appearing in zero positive-weight factors can be set z_l=0 to minimize weight, preserving all D_ret values and never harming the upper-bound legal constraint. This fixing is safe for minimizing the represented retained objective, not a necessary target bit. In particular any exact target gives a feasible retained D_ret=0 legal assignment before this fixing, and changing isolated labels can only lower its physical weight without changing retained defects.

## 2. Reduction to a binary graph parity system with two exact resources

Give each positive-weight factor L a graph vertex v_L. A label occurring in exactly two factor supports becomes an edge between those two vertices, with selection bit z_l. A label occurring once becomes an edge from its factor vertex to one extra common root vertex o. Parallel edges are permitted as distinct IDs. Labels occurring zero times already weight-minimized as above. Add a fresh deficiency edge from every factor v_L to o with selection bit d_L. Its role is to allow, not forbid, a violated preferred parity.

Impose at each factor vertex the selected-edge incidence XOR

    XOR incident edge bits = b_L.

This is exactly d_L = p_L XOR b_L. Impose at the root the XOR of all prescribed factor parities. That final root parity is automatic when all factor parities hold, since every graph edge has two endpoints and hence XOR of selected degrees over ALL vertices is zero. Conversely any assignment to original z labels extends uniquely by its deficiency bits to the parity system: each factor determines its d_L, and root then holds automatically. No restriction on the original labels beyond their bit domains. The graph has no loops; isolated labels were removed, and two occurrences refer to different grouped factor vertices. The root may be isolated in a trivial no-factor case (which can be solved directly). No hidden global oddness requirement.

Give each label edge a weight resource omega_l, each deficiency edge a defect resource w_L, and zero for its other resource. Then selected edges have exactly the variable parts of actual W and D_ret above. We now give a perfect matching gadget realizing EVERY solution of this ordinary binary vertex parity system, including cycles and arbitrary selections of deficiency edges.

For every graph edge e with endpoints u,v, make two new half-edge terminal vertices (u,e),(v,e) and one CROSS matching edge between them. Its presence in a chosen matching will mean that graph edge e is selected. For a graph vertex v of degree d_v and desired parity b_v, take all its half-edge terminals and add one fresh private terminal if q_v=(d_v-b_v) mod 2 is one. Connect all these local terminals in a complete graph with zero-cost INTERNAL matching edges. Local vertex sets for different graph vertices are disjoint. Even if original graph edges are parallel, all half-edge terminal IDs are distinct, and cross-edge selection refers to one precise original edge.

Given any parity-satisfying graph edge selection, include the corresponding cross matching edges (they have disjoint endpoints). At each v the number of unmatched local terminals is d_v+q_v-(number selected edges at v), which is nonnegative and even by the imposed parity. Pair them arbitrarily within their complete graph. This yields a perfect matching. Conversely any perfect matching's cross edges give graph edge selections, since every other terminal is matched internally at its own vertex. The remaining local terminal count must be even, which enforces exactly the prescribed parity. Thus the two sets correspond up to irrelevant internal pairing choices. No matching approximation, no omitted parity conditions, no constraints on graph degree or component size. Both graph resources are exactly carried by the chosen cross edges; internal edges have zero resources. The overall number of terminals is O(N), edges at most O(N^2), since there are at most N label IDs and N actual parity groups, and two terminals per graph edge plus at most one dummy per vertex.

Set one combined nonnegative integral edge cost as follows: a cross edge for label l gets cost (N+1) omega_l, a cross edge for d_L gets cost w_L, internal edges get zero. For every perfect matching its total cost is

    C_match=(N+1) W_var + D_var,

where W_var=sum omega_l z_l and 0<=D_var=sum w_L d_L<=N. The two resource values decode uniquely by integer quotient and remainder in base N+1. Add the exact constants W_0,D_0 to recover actual physical W and retained D. All costs are polynomially bounded in N, and the total possible matching cost is at most (N+1)N+N=N^2+2N. This is why exact matching resource interpolation below is polynomial here; no such claim for exponentially encoded arbitrary resource weights.

## 3. One-sided randomized exact matching resource acquisition

We give full elementary polynomial-coefficient implementation. Let G_M be the constructed matching graph with an even number 2q of vertices, arbitrary fixed vertex order, distinct edge IDs, nonnegative integer costs c_e, and known total-cost upper bound Cmax=O(N^2). If the empty graph occurs, its only matching cost is zero. Over an odd prime field F_p introduce independent indeterminates r_e for every edge ID and an indeterminate z. Build the skew-symmetric matrix T(z,r) with upper entry at i<j equal to sum over edge IDs between i,j of r_e z^(c_e), lower entry its negative, and diagonal zero.

Its Pfaffian is the signed sum over perfect matchings, expanded across the edge choices. The term for a matching M is sign(M) times product_(e in M) r_e times z^(sum c_e). Consequently for every integer C the coefficient of z^C is a polynomial P_C(r) of total degree q. It is identically zero iff NO perfect matching of cost C exists. Indeed distinct perfect matchings use distinct edge-ID monomials even in multigraphs; each monomial has coefficient +1 or -1, nonzero in odd characteristic. Thus no cancellation between distinct matchings in this symbolic coefficient. This is the classical exact-matching polynomial idea; we do not square the Pfaffian and then try to extract coefficients from its determinant, which would mix costs.

Independently sample each r_e uniformly from F_p. For a nonzero degree-q coefficient polynomial the probability its evaluation is zero is at most q/p by the elementary polynomial identity bound. A zero polynomial remains zero for every evaluation, hence no false existence result. After choosing r, compute the univariate Pfaffian at Cmax+1 distinct field points z and interpolate its coefficients, since its degree is at most Cmax. Each numeric skew-symmetric Pfaffian over the odd field is computed in polynomial arithmetic: if a pivot row has no nonzero off-diagonal entry its Pfaffian is zero; otherwise permute a nonzero off-diagonal pivot into the leading 2 by 2 skew block A=[[0,a],[-a,0]], track permutation sign, and eliminate cross block B by a congruence of determinant one. The remaining skew Schur complement is C+B^T A^{-1}B; the Pfaffian multiplies by a. Iterate. The Pfaffian congruence identity follows from its alternating-form expansion (choose p>2q if desired for the exterior-power coefficient argument); this is exact field elimination, no uncertain square root. Interpolate by ordinary polynomial arithmetic over F_p. Choose p>Cmax+1 and p>2q. Since all numeric bounds are polynomial, take a suitable odd prime in a polynomial interval via standard prime existence (Bertrand) and even trial division suffices for polynomial-in-N work. Uniform field randomness uses polynomial bits.

For a fixed call all existing resource costs are correctly identified simultaneously except with probability at most (Cmax+1)q/p by union bound. False positives are impossible. Enumerate all recovered nonzero-cost coefficients (including cost zero if present), decode W_0+W_var and D_0+D_var, restrict to EXACT legal W<=floor(N/3), and choose minimum retained D among them. Exact optimum over represented legal assignments is thus obtained with high probability. If none found, report no verified solution (an RP negative outcome, not a deterministic exact infeasibility proof). If all existent resource coefficients survive, the resulting minimum is exact.

Recover a perfect matching of the chosen exact cost by self-reduction with FRESH randomness. Pick one remaining vertex, try each of its incident edge IDs as included: delete its two endpoints and subtract its exact cost, test the required remaining cost by the same coefficient oracle (negative remaining cost immediately impossible). Take any positive test, repeat until all vertices removed. Every positive test is sound, so whenever a correct decision sequence succeeds it constructs a matching of the exact cost. If all tests fail where a matching exists, declare failure and retry; never invent a witness. At most polynomially many tests (bounded by the number of vertex/edge scans) are made. On each adaptively chosen instance, conditional on the past, fresh randomness gives the same false-negative bound for every existing queried cost. Choose p polynomially large compared with q times the total polynomial number of tests plus initial cost coefficients, so total failure probability is at most 1/4 by union bound. Or amplify independent runs for any smaller failure tolerance. Interpolation, arithmetic and all graph sizes remain polynomial in the explicit actual encoding; no exponential field size or numeric threshold. Finally verify matching edges, exact cost, decoded label assignment, every original physical material bit, exact actual W and actual D by original row IDs. This last step ensures a returned positive near witness is sound regardless of random failures.

## 4. Actual promise consequence and measured rank-paid composition

With no paid rows, the algorithm returns a verified represented legal physical word of minimum TRUE D with probability at least 3/4, or a randomized report that none exists. On any true exact YES in the target-covering chart there is a legal represented word with D=0. Conversely in an actual cubic inventory, D=0 means every original row is odd (one or three selected). Since W<=N/3, the identity 3W=N+2Q3 forces Q3=0 and W=N/3, so such returned word is genuine exact YES. Thus this is already an RP exact-decision/constructive minimum-defect method on the measured read-two support model, without representing arbitrary offchart label words as phases. A true fixed-gap NO has no verified legal word below its given defect threshold, regardless of chart representation. The randomized search is one-sided for such a promise decision.

With paid P original physical rows, the solver exactly minimizes RETAINED D_ret (with the stated probability), not necessarily the final actual D. Any returned legal word satisfies by literal verification

    D_actual <= D_ret + P.

On true exact YES, a represented legal D_ret=0 remains feasible even after omitting rows. Thus if P is below a given fixed-gap threshold delta N, the verified word D<=P succeeds on YES with high probability and cannot exist on promised NO. On arbitrary inputs outside that promise, positive D is just a near witness. This is a measured paid comparator, not a universal small P assertion.

One may also combine a measured actual low-rank cover of high-incidence labels or other target-safe affine preprocessing before this backend: enumerate phases of k independent actual normal directions determining those labels, substitute their forced literal values in the physical reconstruction and parity factors, then recompute effective supports/group costs/read-two check. The remaining unfixed labels may still be optimized off the branch phase chart; any actual target belongs to its truthful branch and is retained. If the required target-containing branch has measured read-two and small paid mass, the outer 2^k branch procedure is randomized 2^k poly(N); one-sided verified successes, failure allowed UNKNOWN when structural checks fail. For exact minimum across many branches amplify errors by O(k+log N) repetitions if needed for a global failure budget; no generic branch/rank/pay guarantee.

No requirement that the retained exact-one table be feasible, no arbitrary-legal-to-odd repair, no trimming: both physical legal weight and soft parity defect are explicit integral resources. This is distinct from the earlier NAV retained-table perfect matching which minimizes W under exact local truth, and C7 paid structural acquisition. The ordinary graph parity gadget and classical exact matching are known mathematical tools; the contribution is their exact actual-label reconstruction and two-resource legal defect composition on this measured class. No general high-girth or NP/QP/BPP conclusion.
