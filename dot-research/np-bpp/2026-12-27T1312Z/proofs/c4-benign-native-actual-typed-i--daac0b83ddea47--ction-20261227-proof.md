# Reserve-preserving typed cubic lifts: many disjoint fundamental windings and a sparse arc-capture obstruction

2026-12-27, C4. Actual ordinary cubic incidence graphs, no generic solver lower bound. This extends the no-owner sparse split-capture theorem in a different direction: a measured cycle reserve bank can obstruct small-support cohomology representatives even without proving successor-graph expansion. It applies simultaneously to every INHERITED base orientation. It is not an obstruction to arbitrary lift-dependent row orientations.

## 1. Setup and deterministic winding obstruction

Let A_0 be a connected proper cubic incidence base with n_0 rows and n_0 materials. Let A be any typed L-sheet incidence lift, preserving every original incidence type as a bijection of its fibers, with N=n_0 L. A repaired lift is allowed as long as these incidence bijections remain. Assume we know a lift map for this structural statement. This is not an assertion of blind acquisition of the map.

Choose any spanning tree of the actual base bipartite incidence graph. Its non-tree incidences index a basis of simple fundamental cycles of the base, one cycle per chord. There are n_0+1. Suppose the lift contains, for every such base fundamental cycle, at least K pairwise vertex-disjoint lifted closed cycles that each follow that fundamental cycle an integer positive number of times (windings). "Vertex-disjoint" here is within each given base cycle; the construction in §3 gives disjointness even across all reserved cycles.

Choose ANY orientation (one of the two cyclic orders) of each actual base row and inherit it on every lifted row of that type. Its actual directed material arc graph has 3N occurrence edges. Use H (tail gain map), J (potential gradient), Y (full fundamental-cycle image) as in the primary no-owner arc theorem. Put W=ker A intersect ker(YH), the actual quotient graphic gradient subspace, and K_0=the repeated real base kernel in ker A. Let e=dim_R ker A - dim_R K_0, the extra real nullity; K_0 always embeds because the edges are typed.

**Deterministic lemma.** If h is repeated (h in K_0) and some b with at most s<K nonzero actual arc occurrences satisfies YHh=Yb, then YHh=0. No integer amplitude bound is needed here. In particular on a full real-rank-repeat lift, no nonzero quotient lattice direction has an s-supported representative for s<K, for any inherited row orientation.

Proof. From ker Y=im J choose actual real starts psi with Hh-J psi=b. At most s physical rows contain a bad arc (even if b is arbitrary real). Fix a base fundamental incidence cycle and its K disjoint lifted windings. At most s windings can touch a damaged row, so one is entirely intact. Traverse it from material to material through their common row. The row's cyclic orientation has exactly one material arc connecting those two distinct materials, which can be followed forward or backward. Its signed Hh gain equals the actual start difference because b=0 on that occurrence. Telescoping around the intact winding gives sum zero. Since h is repeated and the cyclic orientation inherited, this sum is the positive integer winding number times the corresponding BASE signed gain sum. The base fundamental cycle gain is therefore zero.

Here is why checking all base fundamental incidence cycles is enough, even though H is on the different material arc graph. For base row oriented a→b→c→a define row offsets t_{r,a}=0, t_{r,b}=h_a, t_{r,c}=h_a+h_b. Since h is a true homogeneous base kernel vector, h_a+h_b+h_c=0, so every directed arc gain is t_{r,head}-t_{r,tail}. View t as an edge cochain on the base bipartite incidence graph with signed orientation row→material. Its integral around each fundamental incidence cycle is exactly the signed material-arc traversal sum above. Vanishing on a full fundamental-cycle basis makes it a real gradient: choose one root potential and propagate along the tree; every chord is then consistent. Thus there are base material starts whose differences on every material arc equal its Hh gain. Repeat those starts in the lift, obtaining Hh-J psi'=0 on every actual lifted arc, including repaired rows. Hence YHh=0.

**Rank-light quantitative corollary.** Let R_s be the real span of nonzero quotient directions having an s-supported representative in the actual arc coordinates (integer or real, bounded or unbounded amplitude). If

        (e+1) s < K,

then dim R_s≤e. Indeed, from e+1 independent captured directions v_i choose h_i in ker A and representatives b_i with YHh_i=Yb_i=v_i. Since ker A/K_0 has dimension e, a nonzero linear combination of h_i is repeated. The same combination of b_i has support at most (e+1)s, regardless of amplitudes or cancellation. The deterministic lemma makes its quotient direction zero, contrary to independence. Thus the measured short capture mechanism cannot absorb a large residual rank when e is small relative to K/s. This is only a representative-bank obstruction, not a lower bound on arbitrary lattice rounding or on exact/near solvers.

## 2. Independent random typed lift: exact cycle reserve counts

Choose every actual base incidence permutation independently uniformly over S_L. Use the spanning tree to relabel all fiber coordinates so that its permutations are identities: choose one root fiber numbering and transport it along tree edges. Conditional on the tree permutations, the remaining chord permutations are independent uniform S_L (left/right composition by fixed bijections preserves uniformity and independence). The fundamental cycle corresponding to a chord now has lifted windings exactly its chord permutation's cycles. A permutation cycle of length j produces a simple lifted incidence cycle of length j times the base fundamental cycle length; it uses exactly those j common fiber labels at every vertex of the base cycle.

Assume n_0→infinity and L≥n_0^64. Let

        h = floor((1/8) log_2 N),     q=floor(L^{1/4}).

For every chord reserve ALL its permutation cycles of lengths j between h and q inclusive. Each reserved physical incidence cycle has length at least h. We prove that with probability 1-o(1), every chord has at least K=floor((ln L)/16) reserved cycles, and their fiber label sets are disjoint across distinct chords. These bounds are uniform over all proper connected cubic bases.

Let X be the number of cycles of a uniform permutation whose length lies in [h,q]. The exact cycle index formula (number of permutations with counts c_j is L!/prod_j(j^{c_j}c_j!)) gives

        E exp(-X) = [z^L](1-z)^{-1} exp(-a B(z)),
        a=1-exp(-1), B(z)=sum_{j=h}^q z^j/j.

The full sum of coefficients of exp(-a B(z)) is exp(-a B(1)), because it is an entire function. The coefficient above is its partial sum through degree L. For R=1+1/q, the absolute remainder is bounded by

        R^{-L} exp(a B(R)).

Indeed absolute coefficient values are coefficientwise dominated by exp(a B(z)), which has nonnegative coefficients; multiply by R^k and use k>L. Since B(R)≤e B(1)≤e(1+ln q), R^{-L}≤exp(-L/(2q)), so this error is exponentially small in L^{3/4} up to a polynomial factor. Also h=O(ln L) because n_0≤L^{1/64}, hence B(1)≥(1/4)ln L-O(ln ln L). Markov applied to exp(-X) gives

        Pr[X<K] ≤ exp(K) E exp(-X)
                 ≤ L^{1/16-a/4+o(1)}.

Since a=1-e^{-1}>3/5 (e>5/2), the exponent ≤1/16-3/20+o(1)= -7/80+o(1), strictly less than -1/64. There are n_0+1≤2L^{1/64} chords, so union bound proves the simultaneous reserve count.

For a chord, let U_i be its set of fiber labels in these cycles. Since expected number of j-cycles is exactly 1/j (choose the j labels, cyclic arrange, permute the rest), E|U_i| = sum_{j=h}^q j/j ≤q. Each U_i is exchangeable under relabeling and different chords are independent (conditional on tree permutations, and their law does not depend on those permutations). Thus E|U_i intersect U_j|≤q²/L. Summing over all distinct chord pairs gives expected overlaps O(n_0² L^{-1/2})=o(1). Moreover E sum_i |U_i|≤(n_0+1)q, so Markov gives sum_i |U_i|≤L^{1/2} with probability 1-o(1). Both conclusions use explicit slack in the exponent.

Consequently all reserved lifted cycles, even across different fundamental base cycles, are vertex-disjoint: each uses only its own common fiber labels at its base vertices. The physical reserve graph is a disjoint union of long cycles, and for every fixed base incidence type at most L^{1/2} of its lifted edges are reserved (at most one per relevant common label; tree edges use the identity gauge, chords stay inside their own cycle labels). No measured expansion of successor graph is needed.

## 3. Reserve-preserving repair to true connected logarithmic girth

We show actual highgirth repair can preserve this entire reserve bank. This part does NOT claim post-repair rank-light; that separate issue is explicitly left conditional.

First bound the expected number of simple lifted incidence cycles of length ell<h. Any such cycle projects to a base cyclic nonbacktracking walk (local incidence bijections forbid immediate reversal). There are at most 2n_0*3*2^{ell-1} choices of a rooted length-ell base nonbacktracking walk, and L starting labels. As one follows independent random incidence permutations in the original ungauged random lift, conditional on a simple lifted path so far, the final queried incidence slot at the last new vertex has not previously been exposed (the preceding edge is different by nonbacktracking; any other previous exposure touching that physical vertex would violate simplicity). Its target is uniformly distributed among at least L-ell unused outputs of that base incidence permutation. Thus the conditional probability it closes to the starting physical vertex is at most 1/(L-ell). Bounding actual simple cycle count by rooted walks yields E cycles_ell=O(n_0 2^ell) for ell<h<<L, uniformly. Therefore E short cycle count O(n_0 2^h)=O(L^{1/64+(65/64)/8})=o(L^{1/4}). With probability 1-o(1), initially there are at most L^{1/3} such cycles and at most h L^{1/3}=o(L) incidence edges belonging to any. This unconditional bound can be intersected with the reserve events by the union bound; no conditional independence needed.

Given a current short simple cycle of length <h, it has an unreserved edge e because the reserve graph is a union of vertex-disjoint cycles, each of length >=h. Choose that actual base incidence type and a donor edge f of the same type satisfying:
- not reserved;
- not on any current simple cycle of length <h;
- both endpoints at graph distance at least h from both endpoints of e (if disconnected, distance infinite).
Such f exists for large L: that type has exactly L edges, at most L^{1/2} reserved, at most h L^{1/3} on short cycles (we never create new short cycles), and O(2^h) edges meeting the forbidden balls by cubic degree. All are o(L). Edges of different types are never counted as available donors.

Write e=(u,a), f=(v,b) with u,v on the material side and a,b on the row side. Replace these two edges by (u,b),(v,a). This is a typed permutation transposition, preserves all physical degrees and local incidence type distinctness, and does not modify any reserved edge. A new short cycle using one new edge would need an old path between distant endpoint groups {u,a},{v,b}, impossible. A new simple cycle using both new edges has two old path segments: either at least one crosses the distant groups, impossible; or they connect u to a and v to b within the groups respectively. In the latter case the old v-to-b path avoiding f has length at least h-1 because f was not on a short simple cycle; the new cycle has length at least h+1. Thus no new short cycle length <h. The original selected short cycle is destroyed. After at most L^{1/3} switches no short incidence cycle remains. Throughout, all reserved cycles retain their actual vertices and edges, including their typed winding structure.

Initial random lift is connected with probability 1-o(1). In tree gauge, there are at least two independent uniform chord permutations. If they share a proper nonempty invariant subset, one of size k≤L/2, union bound over subsets yields at most sum_{k<=L/2} 1/binom(L,k)=O(1/L). Otherwise their action is transitive, so full lift connected. Again intersect with other events by union bound. During each switch the number of connected components grows by at most two (even the crude deletion bound suffices), so the number after repair is ≤1+2L^{1/3}.

Every connected component of a typed lift contains exactly the same number of sheets at every base type: each incidence bijection restricts to a bijection between the component's corresponding endpoint fibers, and the base is connected. Therefore a largest remaining component contains at least L/(1+2L^{1/3})≫L^{1/2} sheets. Reconnect all others without touching reserves: in any other component choose an unreserved edge (a cubic component cannot consist solely of the reserve's degree-at-most-two edges), and in the largest component choose an unreserved edge of the same base type (there are more than L^{1/2} sheets there, while reserve uses ≤L^{1/2} of that type globally). Every finite cubic bipartite graph is bridge-free: a one-edge cut would give absolute difference of total left/right internal degree sums equal to 1, whereas this difference is a multiple of three. Thus each selected edge can be deleted without disconnecting its old component. The cross-component type switch connects both; any new cycle must use both new edges and old paths within both components, each of length at least h-1, so no new short cycle. At most 2L^{1/3} such reconnects. This retains all winding reserves.

Result: with probability 1-o(1) over initial uniform typed lift, there exists the above mechanically verifiable repair into a connected proper cubic actual incidence graph with incidence girth at least h and all K disjoint windings of each base fundamental cycle retained. The raw Berge girth is at least h/2=Omega(log N). For any base YES, the repeated exact target remains an exact target in the repaired graph; this fact needs no rank assumption. No NO-gap transfer asserted by the reserve proof.

## 4. Combining with rank-light results and precise limitations

The pre-repair iid rank-light theorem of NAV gives E[2^r]≤2+o(1) for extra GF2 nullity r under the same L≥n_0^64; C4 independently audited that exact entropy/Poisson-Gaussian computation. If base d_R=d_GF2, then extra real nullity e≤r before repair by the rank sandwich. In particular with probability ≥1/2-o(1), e≤1 AND the winding reserve event holds in the unrepaired random lift. The deterministic obstruction applies there simultaneously to all inherited orientations.

The highgirth repaired result in §3 preserves reserves, but by itself does not preserve rank lightness. A switch is a rank-one update of incidence matrix, and the crude count L^{1/3} is not small compared with n_0 under the chosen scale. To draw post-repair conclusions with e small, one must independently justify that a rank-light repair theorem accommodates the reserve exclusions, or verify the rank on the actual repaired stock. Conditional on such small measured e, this is now a true highgirth inherited-orientation sparse-capture obstruction with K=floor(ln L/16), dim R_s≤e for (e+1)s<K. For full real repetition e=0 it rules out every representative with support <K, arbitrary real amplitude.

This is interesting on the actual Feige compiler (prior NAV semantic selector graphic projection lower bound implies d_arc+e is linear in original source size): small measured extra e would leave a large quotient residual after any capture from sufficiently small arc supports. It does not show all orientations behave this way. In particular row orientations chosen separately across fibers need not have a constant gain per base traversal, so the key repeated-winding proof would no longer apply. The rank-light, gap, and raw blind reconstruction claims of other theorems are not silently transferred. This is not an algorithm lower bound or a proof of NP noncontainment.

Primary earlier sparse no-owner rounding: c4-benign-native-actual-no-owner-arc-cohomology-quotient-norm-sparse-integer-split-capture-successor-expansion-near-20261227-proof.md. Related NAV rank-light pre-repair proof: root-b2-native-iid-cubic-lift-GF2-ranklight-exact-profile-entropy-Gaussian-parity-lattice-hopeful-pre-repair-proof-NAV-20261227.md. No numerical stock rerun.

## 5. Joint rank-light highgirth reserve theorem (after independent NAV post-repair proof)

The conditional post-repair caveat in §4 can now be discharged for the specific **rank-controlled** random repair of NAV, by a smaller girth threshold and exactly one extra donor exclusion. The separate frozen proof is root-b2-native-iid-cubic-lift-robust-entropy-separated-cycle-ranklight-switch-repair-joint-distribution-proof-NAV-20261227.md (27,228 bytes). On 2026-12-27 C4 independently audited all its substantive §§1–6: the robust entropy dichotomy for every word with low initial syndrome, the sparse relative-syndrome bound, short-cycle separation by two fresh random-pool collisions, physical repair cluster distance invariance and bridge-free connectedness, sparse mode exclusion via actual cubic support components, and the opposite-kernel-bit rank update proof all passed.

Use NAV's exact parameters G=2 floor(log_2 N/2000), D_sep=20G, and K_switch=floor(L^{1/4}) instead of the more permissive repair of §3. Keep our longer reserved cycles from j in [h,q], h=floor(log_2 N/8), q=floor(L^{1/4}), so their incidence length is certainly >=G. Intersect all the NAV high-probability robust profile, sparse syndrome, shortcycle separation and connectedness events with our high-probability reserve count, disjointness and size events. The latter were unconditional iid probabilities, so NO independence between these events is required.

Choose in each initial shortcycle a physical edge that is not reserved. One always exists because the union of reserved edges consists of vertex-disjoint long cycles and cannot contain a whole short simple cycle. For the same-type remote donor in NAV's repair, additionally exclude all RESERVED PHYSICAL EDGES of that incidence pool. There are at most L^{1/2}=o(L) of them; do not need to exclude their endpoints. Section 4 of NAV still supplies L-o(L) distance-compatible donor candidates, and Section 6's opposite-bit rule when r>0 still has at least (1/2-eta)L-o(L)>0 possible donors. All chosen endpoints and shortcycle clusters satisfy the identical original-distance separations, and switches are identical typed permutation transpositions. Thus NAV's no-new-short-cycle, connectivity, sparse-component and nonincreasing-extra-rank arguments apply without any new hypothesis. Every original reserve cycle retains all its own physical incidence edges. It is harmless that a third incidence at some reserve vertex outside that cycle may be switched: type counts and the repeated h values are unchanged, and the winding traversal uses only the two reserved cycle incidences through that row. Later defect representatives are required to avoid the whole actual row, as in §1, which still costs at most one winding per touched row.

Hence the same randomized polynomial repair has the joint output properties:
- true connected proper cubic N=n_0 L native graph with incidence girth at least G (Berge Omega(log N));
- at least K_res=floor(ln L/16) actual vertex-disjoint typed windings of EVERY base fundamental cycle, all reserve edges retained;
- extra GF2 nullity r_final<=max(r_initial,1), using NAV's opposite-bit selection;
- all repeated exact YES base words preserved, and any separately established all-word iid fixed gap remains fixed after at most 2K_switch=o(N) changed row scopes.

The pre-repair E2^r<=2+o(1) theorem implies joint acceptance probability at least 1/2-o(1) for r_initial<=1 and all reserve/repair events. Check actual connectedness, degree, girth, rank, reserve winding certificates, and reject failed trials if desired; logarithmic retries make acceptance likely. Any separate high-probability all-word gap event remains high probability conditional on this constant-probability acceptance, but this reserve proof does not establish such an initial gap event. If base real/GF2 nullities agree, real extra dimension e<=r_final<=1 on accepted rank-light trials by rank sandwich. The deterministic §1 lemma now proves unconditionally on these verified actual outputs:

        dim R_s <= 1 whenever 2s < K_res,

simultaneously for ALL row orientations inherited from the base. The version with measured e=0 gives R_s=0 for s<K_res. This is a substantial mechanism-specific sparse-capture obstruction on genuine connected polynomial-size loggirth rank-light native lifts, without needing successor expansion. In particular, NAV's actual Feige compiler graphic projection lower bound then leaves a linear quotient dimension minus at most one after such sparse capture for all inherited orientations. It does not constrain arbitrary per-fiber orientations or arbitrary short quotient vectors not possessing s-supported INTEGER/real representatives in the chosen arc coordinates, and is not a general solver lower bound. No new stock run.

## 6. Reserve gcd-one, exact repeated lattice saturation, and norm scaling

This section strengthens the reserve mechanism from support-only to exact lattice geometry in the inherited frame. The e>0 sparse-support rank bound remains as above; no amplitude bound for arbitrary linear combinations in an extra-dimensional quotient is claimed.

### Gcd-one winding bank, retained by the SAME rank-controlled repair

For each independently uniform chord permutation, keep the same reserve window [h,q], h=floor(log_2 N/8), q=floor(L^{1/4}). We prove with probability 1-o(1) jointly over all chords that the gcd of its reserved winding lengths is 1.

For ANY deterministic set W of lengths contained in [1,q], let X_W count cycles having those lengths. The previous exact cycle-index calculation with weight 0 instead of exp(-1) gives

        Pr[X_W=0] = [z^L](1-z)^(-1) exp(-B_W(z)),
        B_W(z)=sum_{j in W} z^j/j.

At z=1, the value of the full exponential sum is exp(-B_W(1)). Exactly as above, choosing R=1+1/q, the difference of the partial coefficient sum and the full sum has absolute value <= R^{-L} exp(B_W(R)) <= exp(-L/(2q)+O(ln L)), uniformly over W (since B_W(R)<=e(1+ln q)). This proves a uniform absence upper bound exp(-B_W(1)) plus the exponentially small tail.

First apply to W=[h, floor(L^{1/20})]. Its harmonic sum is at least (1/20)ln L-O(ln ln L), so probability no such cycle is <= L^{-1/20+o(1)}. Thus simultaneously every chord contains a reserved cycle of length at most L^{1/20}, by union over n_0+1 <=2L^{1/64}. Now any prime dividing all reserved lengths for that chord must be at most L^{1/20}. For each integer p between 2 and floor(L^{1/20}) (we may overcount all integers, not merely primes), consider W_p={h<=j<=q : p does not divide j}. Its harmonic sum obeys, uniformly in p,

        sum_{j in W_p} 1/j
          = sum_{j=h}^q 1/j - (1/p)sum_{ceil(h/p)<=a<=floor(q/p)} 1/a
          >= (1/4)ln L - O(ln ln L) - (1/p)(1+ln q)
          >= (1/8)ln L - O(ln ln L).

The second sum starts at max(1,ceil(h/p)); the displayed bound simply overcounts from a=1. Hence probability no reserve length NOT divisible by p is <= L^{-1/8+o(1)}, uniform. Union over all chords and all such p costs factor O(L^{1/64+1/20}), still o(1). Every chord therefore has nonempty reserve lengths with no common prime divisor, so gcd1. This event is an additional unconditional iid event and can be intersected with all prior robust, reserve, repair, rank-light and separate gap good events without independence. Our reserve-preserving NAV repair keeps every such typed winding incidence path intact, so it also retains the exact winding gcd certificate. No modification to the repair or rank proof is needed. The gcds can be checked polynomially from the provided construction map and actual preserved cycles.

### Exact quotient-norm scaling (ANY typed lift with inherited orientations)

Fix an inherited base row orientation and let J_0,H_0,Y_0 be its base signed gradients, tail gain and fundamental material-arc cycle matrix; J,H,Y the corresponding actual lift. Define the quotient spaces of all arc cochains modulo real gradients, and q_1(b)=inf_psi ||b-J psi||_1, q_2(b)=inf_psi ||b-J psi||_2. These infima are attained. The repeat map sends each base directed arc occurrence gain to the same value on its L lifted arc occurrences of that row/type. It induces an injective quotient map: repeating a base gradient gives a lifted gradient, and averaging any lifted gradient over the arc fiber gives the base gradient of its material-fiber-averaged potential. All these identities use actual typed incidence bijections, including after the same-type repair; the arc u→v matching from one material fiber to another is the composition through the row-fiber bijections, so averaging its two endpoints yields precisely the two separate fiber means.

For any repeated arc cochain b=repeat(b_0), not just a homogeneous kernel gain, we have exactly

        q_1(b) = L q_1(b_0),
        q_2(b) = sqrt(L) q_2(b_0).

Upper bounds follow by repeating an optimizing base potential. For lower bounds, take ANY lift potential psi and average its actual residual over every base arc fiber. The result equals b_0-J_0 psi_bar. Integral/finite Jensen for absolute value gives sum_lift |residual| >= L sum_base |mean residual|; for squared norm gives sum_lift |residual|² >= L sum_base |mean residual|². Minimize over psi; the base means are legitimate base potentials. This proves equalities, independent of any winding reserve assumption or rank assumption. The signs of material-arc orientation are inherited; if a row orientation varies across its copies, this argument need not define a fixed base arc map.

### Gcd-one implies exact repeated integer cycle lattice (including affine offset)

Restrict first to a repeated homogeneous vector h=repeat(h_0), A_0 h_0=0. Suppose its lifted cycle image YHh is integral in a full fundamental-cycle coordinate basis. This is equivalent to integer signed gain on every actual material-arc closed walk, because the integral cycle space is generated over Z by fundamental cycles (each non-tree edge is an identity pivot, subtract those cycles, no circulation remains on a forest).

For any base fundamental incidence cycle, let g be the signed base material-arc traversal gain as in §1. Every reserved winding of length j times that base cycle is an actual closed material-arc walk with gain jg, hence jg is integral. As the gcd of its reserved winding lengths j is one, some integer linear combination of the j's equals one; multiplying by g yields g integral. Therefore all base fundamental incidence-cycle gains are integral. Using the row offsets t_{r,*} from §1, all base material-arc closed-walk gains are integral, since each material-arc traversal maps to a two-edge row-incidence traversal and every signed incidence circulation is generated over Z by its fundamental cycle basis. Conversely a base integer cycle gain can be written as H_0 h_0-J_0 psi_0 integral on every base arc (propagate potentials modulo 1 along an actual spanning forest); repeating that integer residual gives actual integer lift cycles. Thus the integer lattice on the repeated image of the true homogeneous kernel is EXACTLY the image of the base saturated integer cycle lattice; no extra fractional denominators can be created by the lift there.

The affine version is also exact. For p_0 in the real affine base chart A_0 p_0=1 (not necessarily binary or even boxed), define row offsets t_{r,a}=0, t_{r,b}=p_a,t_{r,c}=p_a+p_b. Closing arc c→a has gain p_c=t_{r,a}-t_{r,c}+1; other arcs agree exactly. Thus signed traversal gains modulo Z equal the incidence cochain t differences. On a reserved repeated winding, the actual material-arc gain is still j times the base material-arc gain, because orientation and p are inherited/repeated. Gcd-one again forces each g integral in the base; the row closing +1 never affects integrality. Conversely repeat a base modulo-one potential/integer residual. In particular the affine integer cycle coset on the repeated affine image equals exactly the image of the corresponding base affine coset (including emptiness/nonemptiness, and offsets). This is a statement about actual cohomology images modulo gradients, not literal equality of coordinate lists from two differently sized arbitrary fundamental cycle bases.

### Consequences and exact scope

For any nonzero repeated homogeneous quotient lattice direction v, gcd-one forces its base representative to have a nonzero INTEGER gain on at least one base fundamental incidence cycle. The corresponding base material-arc traversal is simple (distinct physical rows, each supplies one distinct arc occurrence) and of length at most n_0. Summing a base residual along that traversal cancels its gradient and has absolute value at least one. Therefore q_1(base)>=1 and q_2(base)>=1/sqrt(n_0), by the triangle inequality and Cauchy-Schwarz. Exact scaling yields

        q_1(lift)>=L,       q_2(lift)>=sqrt(L/n_0).

If the lift has e_R=0 (full repeated real kernel, a measured case not guaranteed by rank-light <=1), every true cohomology lattice direction is repeated. No nonzero integer s-supported amplitude-M capture is then possible when sM<L, a stronger mechanism-specific obstruction than the earlier s<K_res bound. More broadly no such vector can have ANY representative of total absolute mass less than L, regardless of its support or integer amplitude. This argument concerns lattice vectors (integer cycle images); it does not exclude arbitrary small real directions of course.

If e_R=0, every p in the actual affine chart is repeated. The entire affine integer cycle coset and the homogeneous lattice are exactly transferred from the base, and q_1 distance to that lattice is L times the base q_1 distance, q_2 distance is sqrt(L) times the base. The continuous box is also exactly the repeated base box. Consequently the optimum of the global inherited-frame quotient-norm phase certificate, normalized by N=n_0 L, is exactly its base optimum (for q_1); merely lifting does not improve that particular normalized certificate. This does NOT rule out choosing different actual orientations, exploiting extra modes, or using a different rounding mechanism. In fact it gives honest positive complexity transfer: when a base inherited-frame lattice optimization is tractable and a lift chart is fully repeated, the lift problem is the same optimization scaled, no giant raw lattice enumeration is needed.

For e_R>0, the repeated sublattice is an exact saturated prefix, but additional integer directions may shift the affine coset and enable new shorter representatives. Our earlier support-union argument dim R_s<=e_R for (e_R+1)s<K_res remains valid independent of coefficient amplitudes; DO NOT infer the stronger sM<L bound for linear combinations cancelling extra modes without controlling their coefficients. No universal solver lower bound or NP result. No raw numerical rerun.
