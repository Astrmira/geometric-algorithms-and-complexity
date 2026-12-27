# Independent cubic lift: logarithmic extra GF2 rank, separated rank-light repair, full normal cosets, blind source quotient

## 1. Statement and scope

Input any fixed proper connected cubic bipartite base incidence graph H with n material vertices and n row vertices. Each row has three distinct materials, each material has three distinct row incidences; the base need not be linear. Let A_0 be its n×n binary incidence matrix, K_0=ker_GF2 A_0, d_0=dim K_0. Take L=(n+1)^K for a fixed integer K>=64, N=nL, g=ceil(.01 log_2 N). Independently uniformly match the two true fibers of each base incidence. This is precisely the actual graph distribution used in the earlier cubic gap reduction, with the strengthened separated repair below.

For any sequence of such fixed bases as n grows, with probability 1-o(1) over its independent lift draw (uniform bounds independent of the base choice at each size, NOT a joint event over all possible bases), the following holds:
 (i) the initial actual code ker A has dimension d_0+e with 2^e<=1+n^2;
 (ii) choose same-base-type far separated repairs preserving rank whenever an extra mode exists, as mechanically specified in §5. Final connected simple linear cubic graph has incidence girth >=g and still 2^e<=max(2,1+n^2). Every final nonrepeat binary kernel vector has per-fiber sign bias <=2 tau, tau=n^{-20};
 (iii) in the actual dual normal dictionary of the final code C, if W is its repeated base subspace and E=W^annihilator, each material fiber's realized normals fill the ENTIRE affine E-coset of its base normal, no missing forms;
 (iv) for the transparent triple-copy deficit base compiler of the root fixed-gap reduction, the base normal dictionary has trivial translation stabilizer. Consequently the translation stabilizer T of the ACTUAL RAW normal dictionary is exactly E. It is found by finite exact hashing without source labels. Generic branch on T is exact for any actual input. On this distribution the allones-centered zero phase is existence-safe and recovers the precise repeated base quotient of actual odd words; the earlier separated repair theorem gives even exact target set correspondence.
This is a measured structural quotient acquisition, with no claim that solving the remaining source SAT/ordinary exact-one quotient is easy. The raw rank e bound is logarithmic in the polynomial source size, not a universal bound on the base rank.

We credit prior #1675 binary rank-safe short-cycle repair and the earlier odd-prime/binary entropy nearuniform arguments, as well as the recent independently proved uniform all-word entropy and separated sparse-support expansion. The new main step is the explicit nearuniform saddlepoint sum on the PARITY COUNT LATTICE, giving O(log n) extra rank rather than an ambient Welch bound. The repair below preserves the small extra-rank bound, not guaranteed exact base rank; it is a simpler rank-light mechanism using one opposite-coordinate reserve.

## 2. Exact type expectation, uniform entropy event, approximate parity dichotomy

For any actual Boolean word, let k_i be its number of ones in material fiber i and q_i=k_i/L. For base row r let t_r be its actual empirical ordered joint distribution on eight cells; the marginals are the corresponding q_i. Write
 B_i=binom(L,k_i), M_r=L!/prod_s(Lt_r(s))!.
As independently proved in the companion entropy note, the expected number of physical words of any compatible type equals
                      prod_r M_r / prod_i B_i^2.        (1)
Indeed for each fixed material-fiber count word the three incidence sequences at each base row are independent uniform strings of prescribed counts, with probability M_r/prod_{i in r}B_i of its joint type. Different base-incidence permutations are independent, even across overlapping base rows. Multiplying by prod_i B_i actual words and using degree three gives (1).

Define d(t)=(2/3)sum_{j=1}^3 h(q_j)-H(t), natural binary/joint entropies. There are <=(L+1)^{9n} compatible count/type choices and the binomial/multinomial type bounds give expectation at most (L+1)^{2n} exp(-L sum_r d(t_r)). Thus with probability at least 1-(L+1)^{-n},
          sum_r d(t_r) <= 12 n log(L+1)/L              (2)
SIMULTANEOUSLY for every word; otherwise the expected number of violating words is <=(L+1)^{11n} exp(-12n log(L+1))=(L+1)^{-n}. This is an actual universal property of the initial random graph, not conditioned on a later solver or mode.

For arbitrary word w let e_r be the proportion of parity-ODD cells in base row type t_r (the homogeneous kernel requires parity even, not the ordinary exact-one property). Let t_r^* be t_r conditioned on the even cells, or any even distribution when e_r=1. For the even law, any two bits determine the third, so
        d(t_r^*) = (1/3) sum_{a<b} I(a;b) >=0.
Let phi(s)=h(s) on [0,1/2], constant log 2 thereafter, nondecreasing concave. Conditional marginal differences <=e_r and usual binary entropy continuity give
        d(t_r^*) <= d(t_r)+3phi(e_r)+e_r log 8.
This is exactly the mixture entropy bound already verified for onehot types; it depends only on the good-cell support, so applies unchanged to the even support. If eta=(1/n)sum_r e_r is the fraction of parity-bad actual rows in the INITIAL graph, (2) and Jensen imply
     sum_r d(t_r^*) <= J(eta)
       :=12n log(L+1)/L +3n phi(eta)+n eta log 8.        (3)

Use sign biases m_i=1-2q_i. For a conditional even row law, the signs satisfy Y_i=Y_jY_k, and each pair I<=3J(eta). Pinsker, in natural-log convention, bounds
 |E Y_jY_k-E Y_j E Y_k| <= 2 TV(P_{jk},P_jP_k)
                          <=sqrt(2 I(j;k))<=sqrt(6J).
Changing each marginal from the conditional law back to the original bias changes it by <=2e_r<=2n eta; for the product use |ab-a'b'|<=|a-a'|+|b-b'| on [-1,1]. It follows for every base row and every one of its indices i that
      |m_i-m_jm_k| <= 6n eta + sqrt(6 J(eta)).          (4)

The earlier separated repair cap is S_cap=ceil(C n^2 2^g), say C=24. A current homogeneous kernel word after ANY <=S_cap same-type swaps has at most 2S_cap initially parity-bad rows, since each swap changes only two physical row predicates. Set rho=2S_cap/N=O(n N^.01/L). For fixed K>=64, rho=O(n^{-62.35}) with an absolute factor (larger K only improves the exponent), and
 12n log(L+1)/L+3n phi(rho)+n rho log 8
       =O(n^{-61.35} log n)
for K=64, or smaller for larger fixed K. Monotonicity allows replacing eta by rho in (4). The resulting error
       eps_0=6n rho+sqrt(6J(rho))=o(n^{-20}).
These estimates use phi(s)<=s log(e/s) for small s and an upper bound at the deterministic cap, so there is no assumption that actual switch count is exactly the cap.

There is an elementary global bias dichotomy. Put M=max_i |m_i|. Choose a row incident to an index achieving M. From (4), M<=M^2+eps_0 so M(1-M)<=eps_0. If M<=1/2 then M<=2eps_0. Otherwise M>=1-2eps_0. In the first case |q_i-1/2|<=eps_0<tau=n^{-20} for every fiber. In the second case, whenever one row index has absolute bias >=1-c', the other two have absolute biases >=1-c'-eps_0 (their product absolute value >=that, each factor <=1). Propagate along the connected actual BASE co-row graph, which has n vertices and a path of at most n-1 edges between any two, to obtain
   |m_i|>=1-(n+1)eps_0
for every fiber, i.e. minority occupancy <=(n+1)eps_0 L/2. For sufficiently large n this is <alpha L, alpha=2^{-256} of the previously proved sparse expansion event. No p-odd field or real moment assumption enters.

This gives the dichotomy on every initial or intermediate homogeneous kernel word, on the same original entropy event, once we show that the concentrated case must be the repeated base kernel.

## 3. Actual sparse expansion during the full separated repair process

Use the previously proved independent-lift separated-repair theorem
 B2-native-independent-lift-separated-repair-uniform-sparse-fiber-expansion-exact-target-bijection-and-raw-constant-connected-flip-ultranear-purification-20261227-proof.md.
Recall its initial high-probability events: simultaneously every material set with <=alpha L vertices per material fiber has row-neighborhood at least (2-1/16)|X|; distinct initial simple short cycles (<g) have mutual original distance >g; short-cycle cap S_cap; initial graph connected. The exact DFS exposure union bounds, including overlapping cycles, are in its §§2-3. They hold uniformly for our sequence of arbitrary fixed bases. The specified reserve law requires current distance >g from the offending edges, and original distance >g from all original short-cycle vertices and all prior reserve endpoints. Each switch destroys a chosen original short cycle, creates no new short cycle, preserves connectivity, and all event blocks (four endpoints of each switch) remain at mutual current distance >g. In particular far-reserve forbidden count is O(g S_cap 2^g)=o(L), even adding all original-neighborhood restrictions.

We require the following small strengthening of its expansion survival proof: at EVERY intermediate stage, not just after final girth repair, expansion >=15/8 holds on those fiber-sparse sets. Proof follows the same component analysis, with one observation for remaining short cycles. Every current short cycle is an initial one not yet destroyed; every prior event block has ORIGINAL distance >g from its vertices (different original short cycles separated and reserves originally far from all of them). Current distance from a prior block to any remaining short cycle is also >g: in any path to that cycle take its LAST event-block visit; the subsequent path segment uses only untouched original edges, since modified edges are internal to event blocks. Its endpoints have original distance >g.

For any current connected error-incidence component with s material vertices, t neighbors, and all 3s incidences out of those materials, a forest gives t=2s+1. If no switch block touches its selected material vertices, t equals its original neighborhood, so original expansion directly applies. Otherwise if it is nonforest, it either contains a cycle of length >=g, giving s>=g/2, or a current short cycle. In the latter case there is a path inside the component from a representative selected material of a touched event block to that cycle. It has length <=2s because a simple path alternating material/row vertices uses at most s materials (regardless of number of row leaves). But block-to-cycle current distance >g, so s>g/2 as well. If b>=2 touched event blocks, their chosen representatives have intrinsic component distances >g; disjoint balls of radius floor(g/2) with >=floor(g/2)+1 vertices each fit in s+t<=4s, hence b<=8s/g. For b=1 in the nonforest touched case the same bound follows from s>=g/2. The original-to-current neighbor loss is <=2b, as only a switch on at least one selected material endpoint can change that set, by at most two. Therefore t>=(2-1/16)s-16s/g>=15s/8 for large n with g>=256. Sum components. This establishes the intermediate expansion, without assuming the partly repaired graph already has final girth.

Now let a current homogeneous kernel word be in the concentrated case of §2. Its majority bit in each fiber yields an actual base kernel word: otherwise for a base row with odd majority parity, since three minority fractions sum <3alpha<1, at least one physical copy has all three majority bits (union bound using the actual current matchings), contradicting its even parity. Repeat this base kernel word through the physical fibers. Its difference E' with the current word has <=alpha L positions per fiber, and is itself a current homogeneous kernel vector because the repeated base vector is always in the kernel by same-type preservation. If nonzero, every row touched by E' has exactly two error members (even parity, row length three), so |N(E')|=3|E'|/2. The proved current expansion >=15/8 contradicts. Thus the concentrated word is exactly repeated. Conversely every repeated base kernel word is constant in each fiber (hence concentrated for tau small). We have proved:
  ANY nonrepeat homogeneous kernel word in the initial or current separated graph with <=S_cap swaps satisfies |q_i-1/2|<=tau for EVERY fiber. (5)
No assumption of initial or current kernel dimension was needed to prove (5).

## 4. Uniform saddlepoint sum on the parity-count lattice

It suffices to bound the expected count of initial homogeneous kernel words in the uniform window |q_i-1/2|<=tau=n^{-20}. We do not condition on event (2) or expansion for this expectation.

For each such actual even word, WRITE x_i=q_i-1/2. In any row r with indices i,j,k, its empirical joint type is determined uniquely from its three marginal counts because only the four even cells are allowed:
 t_{000}=1-(q_i+q_j+q_k)/2;
 t_{110}=(q_i+q_j-q_k)/2; similarly t_{101}, t_{011}.
In the window, these are .25+delta_s where the four deltas are the signed three-coordinate Hadamard combinations of x_i,x_j,x_k divided by 2. They sum to zero and
               sum_s delta_s^2 = x_i^2+x_j^2+x_k^2.
For sufficiently large n, all cell probabilities are between 1/8 and 3/8, all q_i between 1/4 and 3/4. The necessary and sufficient cell INTEGRALITY condition is k_i+k_j+k_k even, since their half-sums have the same parity modulo 2. Thus the admissible global parity vector (k_i mod 2)_i lies in the original BASE kernel K_0, with exactly 2^{d_0} possible parity vectors. This count-lattice restriction is essential; omitting it would produce a spurious factor 2^n.

Taylor expansion on these fixed compact intervals, with absolute constants and uniform remainders:
 h(1/2+x)=log2-2x^2+O(tau x^2) for |x|<=tau;
 H(.25+delta_1,...,.25+delta_4)
       =log4-2sum_s delta_s^2+O(tau sum_s delta_s^2).
For the first formula use bounded third derivative near 1/2; second uses sum delta=0 and bounded third derivatives near 1/4, and |delta_s|<=3tau/2. Consequently
       d(t_r) >= (2/3-C_1 tau) sum_{v in r} x_v^2,
       sum_r d(t_r) >= (2-C_2 tau) sum_i x_i^2,        (6)
using each actual base material three times. Constants C_j are absolute.

Uniform factorial Stirling bounds (relative log error O(1/L) for all counts >=L/8) give
 M_r=(2 pi L)^(-3/2)(prod_s t_{r,s})^(-1/2) exp(LH(t_r)+O(1/L)),
 B_i^(-2)=(2 pi L) q_i(1-q_i) exp(-2Lh(q_i)+O(1/L)).
The row prefactor product obeys
 (prod_s t_{r,s})^(-1/2)
     <=16 exp(C_3 sum_{v in r}x_v^2),
because log at the uniform type has no linear term (sum delta=0) and bounded second derivative. Also q_i(1-q_i)<=1/4. Combining these facts, (1), (6), etc., gives for each compatible k in the uniform window
 E[# actual kernel words of type k]
   <= [4/sqrt(2 pi L)]^n
      exp(O(n tau^2+n/L))
      exp[-(2-C_2 tau) sum_i (k_i-L/2)^2/L].            (7)
All absolute error bounds are independent of H and the particular compatible k. There is no other arbitrary row type choice or polynomial factor: each valid parity row type here is uniquely specified by the counts. The exact factorial prefactors in (7), not coarse entropy types, are necessary.

Let a=2-C_2 tau>0. For each parity b in {0,1}, extend the one-coordinate sum to all integers of that parity, obtaining
 sum_{k in b+2Z} exp[-a(k-L/2)^2/L]
       <= (1/2)sqrt(pi L/a)+2.                        (8)
This elementary Gaussian-lattice bound holds for any center L/2 and either parity: on each monotone side of the Gaussian, integrate over intervals of length two towards the peak to bound all but at most two central sample terms; each central term <=1. The integral of the whole Gaussian is sqrt(pi L/a). Thus no divisibility assumption such as L even is used.

Sum (7) over the window count vectors, partitioned by their parity vector in K_0. Drop the window restriction inside each parity choice, use product of (8), and expand the prefactor:
 [4/sqrt(2 pi L)] * [(1/2)sqrt(pi L/a)+2]
       = sqrt(2/a)+O(L^(-1/2))
       = 1+O(tau+L^(-1/2)).
There are exactly 2^{d_0} allowed parity vectors. Therefore the expected number U of initial uniform-window homogeneous words is bounded by
 E U <= 2^{d_0} exp(O(n tau+n/sqrt(L)+n tau^2+n/L))
        = 2^{d_0}(1+o(1)) <=2^{d_0+1}.                (9)
This is uniform as n grows and L=(n+1)^K, including arbitrary d_0. We used only an upper bound on the Gaussian sum, not an unproved asymptotic independence or limiting distribution.

Markov gives P[U>2^{d_0} n^2]<=2/n^2 for sufficiently large n. Intersect with the original high-probability events (no conditioning of the expectation). By (5), all initial nonrepeat kernel words occur in this window. All 2^{d_0} repeated base words lie outside it, since their fiber counts are 0 or L. Thus if initial nullity=d_0+e,
               2^e <= 1+n^2                           (10)
on the intersection. This proves the logarithmic extra-rank estimate directly. It is NOT a statement that random lifts are rank-normalized exactly, nor a uniform bound when L is a small constant; the L polynomial exponent is deliberately large for uniformity across arbitrary growing bases.

## 5. Rank-light separated reserve selection

The lift constructor knows the base incidence labels and can compute current GF2 kernel by ordinary elimination. At each separated short-cycle repair of §3, if the current kernel contains a nonrepeat vector y, choose one by inspecting any kernel basis for a fiber-nonconstant vector. If every basis vector is fiberconstant, all are repeated and the current extra rank is zero. If y exists, (5) gives in EACH material fiber a fraction (1/2 +/-tau) of y=1. Let u be the material endpoint of the offending edge, and choose a reserve f=(v,s) of the same base incidence type with y_v != y_u, in addition to all separated/current far requirements. Among the L actual edges of that type at least (1/2-tau)L have the required opposite material bit; their material endpoints enumerate the material fiber exactly once. The total forbidden by all distance/short-cycle restrictions is o(L) as before, hence such a reserve exists. If there is no nonrepeat vector, pick any allowed reserve. All choices can be made mechanically by checking the actual graph and kernel; no target word is used.

Write the matrix update over GF2 as
 A' = A + a b^T,
 a=e_r+e_s on actual row coordinates,
 b=e_u+e_v on actual material coordinates.
If an opposite vector y in ker A was selected, b^T y=1, so A' y=a. Therefore a belongs to col(A'). For every z, A z=A' z-a b^T z also belongs to col(A'), showing col(A) subspace col(A'), hence rank(A')>=rank(A). This elementary argument handles both the rank-increasing and rank-neutral cases without any left-kernel test or hidden sign normalization. Base repetition stays in the kernel regardless, by actual same-incidence preservation. Thus while extra rank is positive, it cannot increase. If extra rank is zero, an arbitrary such rank-one switch loses rank by at most one (and cannot reduce nullity below d_0), so extra rank afterwards is <=1. By induction, throughout all switches extra rank <=max(initial e,1); (10) persists (n large). There are <=S_cap switches; these added opposite requirements do not change no-new-short-cycle, separation, actual connectivity, or intermediate expansion proofs, because reserves satisfying them were selected inside the same allowed set. Computing an elimination basis each stage is polynomial time in physical size and number of switches, albeit not optimized.

Final graph is the verified separated high-girth repair. All nonrepeat kernel words satisfy (5). The earlier exact-Boolean target correspondence proof also applies unchanged to this strengthened choice of allowed reserves: uniform exact-majority entropy event plus final sparse expansion show every actual exact word exactly repeats a base exact target. This last statement concerns ordinary exact-one words, separate from the homogeneous parity kernel.

## 6. Full actual fiber normal cosets via Fourier inversion

Let C=ker_GF2 A_final and W its repeated BASE kernel subspace, with dim W=d_0, dim C=d_0+e. Each actual physical coordinate is an evaluation normal f_v in C^*, a linear functional on homogeneous vectors. Set
         E = {h in C^*: h(w)=0 for all w in W}.
Then dim E=e, and restriction to W identifies C^*/E with the base dual. In each actual material fiber i, every f_{i,j} restricts to the same base normal g_i. Thus all normals in that fiber lie in a single affine E-coset. Need the reverse, full realization.

Choose any actual f_{i,0} in a fiber and put mu_i on E as the empirical distribution of f_{i,j}+f_{i,0} across its L physical material copies. Each nonzero character chi of the GF2 group E is induced by evaluating on some k in C\W: evaluation C onto E^* is surjective, kernel W (perfect finite-dimensional dual pairing). Its Fourier coefficient is
  E_{h~mu_i} (-1)^{chi(h)}
    = (-1)^{f_{i,0}(k)} E_j (-1)^{f_{i,j}(k)}
whose absolute value is the actual fiber sign bias of that nonrepeat kernel word, <=2tau by (5). Fourier inversion on the finite elementary abelian group gives for every h in E
 mu_i(h) >= 2^{-e}[1-(2^e-1)2tau] >0
for all sufficiently large n, since 2^e<=1+n^2 and tau=n^-20. If e=0 this is automatic. Thus EVERY actual fiber realizes all elements of its full E-coset (not merely spans them). No generic random-multiplicity or independence assumption is made among the fiber evaluations; the deterministic bias bound for all nonrepeat codewords proves the positivity.

Let D be the dictionary of distinct actual normals, and D_0 the dictionary of distinct base normals. If pi:C^*→W^* is restriction, the proved full realization says exactly
                          D = pi^{-1}(D_0).           (11)
Therefore its translation stabilizer
 T(D)={h in C^*: D+h=D}
equals the preimage of the base stabilizer T(D_0); always E⊆T(D), and equality holds iff T(D_0)=0.

## 7. Transparent actual cubic compiler has trivial base stabilizer

Use root's explicitly verified triple-copy deficit compiler for proper connected bounded-occurrence 3CNF (the exact5 Feige source is its main use). It has m' parent clauses after any connectivity connectors, a partial inventory of 28m' rows,42m' materials and 42m' deficit slots. Three copies and per missing slot two new filler materials u_j,v_j, with three rows (x_1,u_j,v_j),(x_2,u_j,v_j),(x_3,u_j,v_j), yield n=210m' on each physical shore.

In the homogeneous GF2 base row equations a filler implies x_1=x_2=x_3 and v_j=u_j+x_1. After eliminating v_j one may choose u_j independently of all partial variables and other filler u coordinates. More formally the base kernel is the direct sum of (a) solutions on the partial-copy variables satisfying their original homogeneous equations and all filler copy equalities, and (b) one independent coordinate u_j per deficit slot. This follows by the displayed row equations and synchronous backfill v_j=u_j+x. Thus in the dual normal dictionary every nonfiller normal has private filler projection zero, while the two filler normals for slot j are u_j and u_j+x_j, with private projection exactly its unit vector e_j. No other actual material uses private coordinate j. The projected support on the private factor is exactly {0,e_1,...,e_k}, k=42m'>=2.

If a translation h stabilizes the base dictionary, its private projection stabilizes this set. Since zero maps to a member, a nonzero projection would be some e_j; taking e_i for i!=j yields e_i+e_j absent. Hence h has zero private projection. It must therefore preserve each private pair {u_j,u_j+x_j} setwise, requiring h=0 or h=x_j (if x_j=0 the set is a singleton and already forces h=0). Such a zero slot exists: each private force gadget has rows (p,r,z),(p,r,s),(z,s,t). Homogeneous GF2 equations imply z=s and t=0. Its t variable appears only in the third partial row, degree one and two deficit slots, both x_j=t homogeneous zero. Hence a singleton private class forces h=0. This argument permits any alias among nonfiller normals and between u_j,v_j when x_j=0; no asserted pairwise distinctness of all materials is needed. Therefore T(D_0)=0, and (11) yields T(D)=E for every good draw of this transparent source compiler.

A stronger robust separation (not needed for full cosets): with physical multiplicities carried, any actual translation h outside E has a nonzero projected base translation. If its private projection has >=2 nonzero axes, every nonfiller normal (126m' actual base coordinates) maps to an absent private projection. If its projection is e_j, every other filler axis moves outside support, accounting for 2(42m'-1) base coordinates. If projection is zero but h projects nonzero, every singleton filler on t=0 moves to an absent base form in its own private axis. There are 6m' forced-zero gadgets (two per source literal occurrence), each t of degree1 contributing two deficit slots, or 24m' actual filler coordinates with these singleton normal pairs. Thus in all cases at least 24m'=(4/35)n base coordinates have no translated base normal. Any physical lifted coordinate of those types has no matching actual partner under h, even if actual cosets are only partly realized. For the raw weighted dictionary define missing mass
 M(h)=sum_{f in D : f+h notin D} (actual physical multiplicity of f).
Then M(h)>=(4/35)N for every h outside E under this compiler structure. A measured small-M direction is therefore inside E on the promised distribution; not a universal sound pin for arbitrary B2. In our full-coset theorem M(h)=0 for every h in E.

Another mechanically visible diagnosis: after quotienting by E, all actual coordinate class masses are L times their base mass, and every actual row-type mass is L times its base mass, by type preservation. The gcd of projected coordinate class masses is exactly L for this compiler. At least one nonzero x_j exists: a force gadget's p variable appears in the two first rows, degree two, hence has a deficit slot. Its homogeneous evaluation is nonzero (choose p=r=1 and other partial variables zero in all three copies; the original homogeneous rows and copy equalities hold, and all fillers have their homogeneous backfill). For this slot u_j and u_j+x_j are distinct and have their own unique private projection, each material multiplicity one in the base. Thus a class of physical mass exactly L exists, while every projected class mass is divisible by L. This proves the gcd diagnosis, without supplying L or the original variable names to the raw quotient algorithm. Dividing both coordinate and row multiplicities by the recovered gcd reconstructs the actual base normal-class inventory up to alias-class relabeling (not the full original material identities within an alias class).

## 8. Generic exact dictionary-stabilizer branch and measured raw acquisition

On ANY actual input whose odd affine chart is nonempty, let its actual Boolean odd words be represented over GF2 as x_v=x_v^0+f_v(z), with full parameter space C and actual affine origin x^0. For native cubic inventory one may always choose x^0=allones, but an elimination program may choose a different origin. Compute D of all distinct actual homogeneous readout normals f_v (zero included if it occurs). The finite translation stabilizer T={h:D+h=D} is a GF2 subspace: it contains zero, is closed under sums, and translations are invertible. To find it exactly choose any f_0 in D; every stabilizer h is among f_0+f for f∈D. Test each candidate by hash membership of every translated normal in D (finite equal cardinality means inclusion gives equality), then row-reduce the resulting directions. This uses only the actual raw readout dictionary, polynomial work.

Branch over every functional lambda∈T^*, at most 2^{dim T} branches. Impose the actual affine pin h(z)=lambda(h) on a basis of T, keeping all other actual parameter-space relations. For each dictionary T-coset choose representative f_c. If f_v=f_c+h, its physical bit in this branch is exactly
          x_v = x_v^0 + f_c(z) + lambda(h)   over GF2.
Thus all physical material bits in a coset are a common remaining readout with their actual known affine offsets (possibly complemented). Repeated rows, actual multiplicities and every original row predicate must still be checked; the distinct coset representatives need not be independent and no fictitious freedom is added. Retain the quotient affine chart or its actual relations. This is a genuine exact all-target branch decomposition on any raw input, even if the dictionary stabilizer has nothing to do with fibers. All odd words, hence every exact ordinary target, occur in their actual unique lambda branch. Physical weight, bad rows and legal parity objective are preserved by backfill. One may solve/reject branches using any independent correct backend; the stabilizer construction itself does NOT prove them tractable.

For our good-draw transparent compiler, dim T=e=O(log n), T=E exactly. The allones-centered branch lambda=0 is z∈W (annihilator of E), precisely the repeated base homogeneous kernel; because allones is the repeated odd origin, it represents all repeated base odd words. Ordinary exact targets all repeat under the separated-repair law, or at least a YES base worker always has a repeated exact solution; hence this branch is existence-safe on this distribution. For a DIFFERENT chosen affine origin the label of this branch can be nonzero, so retain generic branching or compute the correct shifted restriction. Do not infer a literal phase index from homogeneous dictionary alone. This addresses real normal coordinates and offsets exactly.

The resulting quotient has the base normal signature inventory, actual row multiplicities, and source-level complexity. It may eliminate an enormous physical dimension and expose known exact-one local gadgets or conditional SAT backends, but it leaves the genuine hard original source choice. The base kernel rank d_0 can remain linear in n. This theorem establishes measured all-source quotient recovery with polynomial-time construction and high probability, not an algorithm for arbitrary fixed-gap YES acquisition or an NP inclusion.

## 9. Fresh finite root control, different small-lift law

Independent root finite control (not used in the proof): actual base N_0=4200, L=24, independently verified base GF2 rank3080/nullity1120 and actual physical N=100800 GF2 rank99679/nullity1121. Thus one extra mode in this fixed small-lift instance. Actual full dictionary exported, 4081 nonzero normals plus zero (size4082). Root mechanically tested translation stabilizer from the raw dictionary with no source labels and found size2, dimension1 (nonzero direction identifier SHA 8148da889fce48f28dd740e0907e14091cb8f96fde2d3981993e561ec70a927b). Quotient yielded 2040 nonconstant classes; gcd of actual class multiplicities was 24 (class-mass histogram 24:1200,48:240,72:480,144:120 plus actual constants). Generic two functional branches were reconstructed with actual affine offsets; one had independently measured forced physical weight lower bound45176>33600 and was rejected, while the other had no mixed offsets, fixed1 count8640, and a verified actual D=0. Root reports the true actual good branch had index 1 under its elimination affine origin, emphasizing the offset distinction above. This is a useful independent illustration, not a probabilistic test of our large-L separated rank-light law or a general source solver guarantee.

No further seed sweep, ETH claim, general hierarchy lower bound or arbitrary base solver assertion is made here.
