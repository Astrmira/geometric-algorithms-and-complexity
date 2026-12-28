# Projective all-lines spectral rejection and an independently robust physical fixed-gap compiler

Scope: pure abstract Boolean exact-one / cubic incidence mathematics. The spectral test below is a polynomial exact-target exclusion on a verified target-complete odd chart. Its exclusion is not automatically a fixed-gap lower bound for arbitrary legal nonodd words. We separately construct a growing actual fixed-gap NO family and prove the allword gap using robust occurrence equality clouds. The high-girth conclusion is a conditional application of the earlier audited full-IID rank-safe fixed-gap lift theorem, not a newly sampled raw lift. Only two fixed finite base controls are used.

## 1. A measured convolution obstruction

Let a verified target-complete affine Boolean parity chart on some positive payload inventory have reference all ones, with normal vectors l_i in its GF(2) dual. Multiplicity is actual coordinate multiplicity. Write a coordinate as x_i=1+<h,l_i> (the sum is Boolean). Let mu be the probability measure assigning each normal its multiplicity divided by the number of payload coordinates. For the character chi_h(l)=(-1)^{<h,l>}, the selected fraction is (1+mu_hat(h))/2. If every exact target projects to this chart and has selected fraction 1/3 on this payload inventory, it requires mu_hat(h)=-1/3. Here this fraction is independently verified by actual exact-one payload incidence, rather than presumed from arbitrary row weight.

Put tau=TV(mu,mu*mu)=1/2 sum_l |mu(l)-(mu*mu)(l)|. The convolution Fourier identity and |chi_h|=1 imply

    |mu_hat(h)-mu_hat(h)^2| <= 2 tau.                 (1)

In particular, tau<2/9 excludes all exact targets. More generally, for 0<=epsilon<1/6, a chart word with selected fraction at most 1/3+epsilon has coefficient <=-c, c=1/3-2epsilon, and thus tau>=c(1+c)/2. This uses monotonicity of t+t^2 for t>=0. The test is exact rational arithmetic on a sparse normal dictionary: aggregate all ordered pair sums and compare the resulting rational measures. No generic bound on tau is asserted. The pointwise convolution comparison is distinct from the earlier signed absolute self-shift/entropy and shift-mixture target-pinning methods (C4 and C3/B4).

An arbitrary legal physical word need not be odd or belong to the chart. Thus (1) by itself proves neither a lower bound on that word's defect nor a general promise solver.

## 2. Logical projective source: independently allword robust

For k>=3 let n=2^k-1 and introduce one Boolean material for each nonzero vector a in GF(2)^k. Make one positive exact-one row for each unordered triple {a,b,a+b} of distinct nonzero vectors. Every unordered pair occurs in exactly one row. Consequently there are M=n(n-1)/6 rows and every material has degree d=(n-1)/2; the logical incidence is connected.

The logical odd chart has reference x=1. Its homogeneous readouts y=x+1 satisfy y_a+y_b=y_{a+b} for distinct nonzero a,b. Extend y_0=0. The equality then also holds if a=b or either argument is zero, so y is a genuine additive functional on GF(2)^k. Conversely each additive functional satisfies the homogeneous equations. Thus the complete homogeneous chart has dimension k and the normal dictionary consists of exactly all nonzero a, each with the same occurrence multiplicity. For the uniform measure on these n points, mu*mu(0)=1/n and mu*mu(a)=(n-1)/n^2 at each nonzero a. Hence tau=1/n<2/9, giving the spectral exact NO certificate.

We prove an independent ordinary failed-row bound, valid for every logical Boolean word, odd or not. Suppose s materials are selected, a_j counts logical rows with j selected entries, and Q=a_0+a_2+a_3. Since d*s-M=-a_0+a_2+2a_3,

    |3s/n-1| <= 2Q/M.                              (2)

Every selected pair belongs to exactly one row, so binom(s,2)=a_2+3a_3<=3Q. As 3M=n(n-1)/2, we have Q/M>=s(s-1)/(n(n-1)). If Q/M<1/32, then by (2), s>5n/16. For n>=8 this implies s>=n/4 and s-1>=n/8, contradicting Q/M<1/32. For n=7 it implies the integer s>=3, giving Q/M>=1/7, again contradiction. Therefore

    every logical Boolean word has Q >= M/32.        (3)

This counting proof is not derived from (1).

## 3. A mechanically certified occurrence cloud with uniform expansion

We will use a 3-regular bipartite multigraph H with d vertices on each shore and exactly 3d distinct edge IDs, all parallel edges retained. For every sufficiently large d such an H exists with a fixed spectral certificate. The following elementary proof avoids a hidden expander assumption. Thanks to NAV for an independent union-bound expansion argument on this same multigraph model.

Take H to be the union of three independently uniform perfect matchings between the shores. Set eps=1/100. For any fixed left set A of size a<=d/2, put t=floor(eps*a), b=a+t. If |N(A)|<=b, its neighborhood lies in some B of size b. For fixed A,B, the probability that all three matchings send A into B is [binom(b,a)/binom(d,a)]^3. Summing over the choices gives at most

    binom(d,b) binom(b,a)^3 / binom(d,a)^2.

Bound binom(d,b)/binom(d,a) <= (d/a)^t, binom(d,a)>=(d/a)^a, and for t>0 use binom(a+t,t)<=(e(a+t)/t)^t. The logarithm is bounded by

    -(a-t) log(d/a)+3t log(e(a+t)/t)
      <= -0.7 a log(d/a).

Indeed t/a<=0.01, the function u log(e(1+u)/u) is increasing for u>0, 0.03 log(101e)<0.18<0.29 log 2, and log(d/a)>=log 2. The case t=0 satisfies the bound directly. For a<=sqrt(d) the sum is bounded by a geometric series with terms d^(-0.35a); for a>sqrt(d) it is bounded by d*2^(-0.7 sqrt(d)). Both tend to zero. The same argument using inverse matching permutations applies on the right. Thus with probability tending to one every set of size at most d/2 on either shore has at least (1+eps) times its cardinality in neighbors.

Now any vertex cut set X with shore sizes a>=b and s=a+b<=d has at least gamma*s boundary edges for gamma=eps/5=1/500. If a-b>=eps*s/4, at least 3(a-b) edges cross by degree counting. Otherwise b<=d/2 and the number of outside neighbors of its smaller shore is at least (1+eps)b-a > eps*s*(1/4-eps/8)>=gamma*s. The roles of shores can be swapped. Parallel edge multiplicities only increase the edge boundary lower bound.

For completeness, this edge expansion implies an ordinary rational positive semidefinite certificate. For any nonnegative vector p supported on at most half the vertices, the layer-cake identity for p^2 gives

    sum_edges |p_u^2-p_v^2| >= gamma ||p||^2.

Cauchy-Schwarz upper bounds the same sum by
sqrt(sum_edges(p_u-p_v)^2)*sqrt(sum_edges(p_u+p_v)^2)
<=sqrt(6 ||p||^2 E(p)), with E(p)=sum_edges(p_u-p_v)^2, including all edge multiplicities. Hence E(p)>=gamma^2||p||^2/6. For any mean-zero f, choose a median m and split f-m into positive and negative parts with support at most half each. Their squared norms sum to ||f-m||^2>=||f||^2, and their energies sum to no more than E(f) (opposite signs can only increase the full edge difference square). This proves

    L_H >= lambda_0 (I-J/(2d)), lambda_0=gamma^2/6=1/1500000.       (4)

Here L_H is the unnormalized graph Laplacian, J the all-ones matrix. Verify (4) directly in rational arithmetic by exact symmetric elimination: a negative diagonal pivot rejects, a zero diagonal in a PSD matrix must have an identically zero row (otherwise reject), and each positive pivot is removed by the Schur complement. Rational fraction-free elimination gives polynomial bit complexity (entries are bounded-size rationals and minors have polynomial bit length). One may sample a bounded number of trials and accept only a verified matrix, or simply take any accepted H. The proof above gives acceptance probability tending to one for a trial; no assumption about sampled clouds is needed after verification. For every accepted H and every vertex subset S of size at most d, apply (4) to its indicator minus its mean. Its centered squared norm is |S|(1-|S|/(2d))>=|S|/2, while the energy is exactly its edge boundary. Thus we have the verified expansion

    |boundary(S)| >= gamma' |S|, gamma'=1/3000000.                (5)

In particular H is connected. This is the constant actually used below, even when a sampled graph was not independently checked for the stronger combinatorial expansion.

## 4. Actual positive proper square cubic incidence and its exact affine chart

Make three actual payload copies of each logical row, using a fresh occurrence clone for every logical material occurrence in each copy. There are 3M payload rows and 9M clones. For each logical material with d original occurrences, assign its 3d clones bijectively to the edge IDs of an accepted H from §3. Use one copy of H per logical material (the same accepted graph is allowed). For every vertex of each H, create a fresh pair of private materials p,q and three actual rows (clone_e,p,q), one for each edge incident to that vertex. These are the cloud rows.

Each clone is used in one payload row and exactly one cloud row at each endpoint of its assigned edge: degree three. Each private material occurs in exactly its three cloud rows: degree three. The group consists of three distinct clone IDs even when H has parallel edges. All rows are proper triples of distinct materials. Payload rows are distinct by fresh clones; cloud rows in the same group use different clones; rows of different groups use disjoint private pairs; a payload row never contains a private material. Thus actual row triples are distinct. Since nd=3M, there are 2nd=6M cloud groups, 12M private materials and 18M cloud rows. There are N=21M materials and N=21M rows. Connectedness follows from H connected in each clone class, the clouds connecting clones at their common H vertex, and the connected logical incidence linking classes through payloads.

On the full actual odd chart (reference all ones), each cloud's three parity equations imply equal clone bits, and H connected propagates this equality to the whole logical material class. The private pair sum homogeneous equation is then determined by the shared logical normal, leaving exactly one free binary phase per group. All logical parity equations remain, with three duplicate payloads. Conversely any logical parity word extends by freely choosing one private member per group and setting the other to meet oddness. Thus the full actual homogeneous nullity is k+6M. There is one independent private normal direction per group, and its two actual private normals are that direction and that direction plus the nonzero logical normal of the group. They are distinct from each other and from all other classes. Logical high classes have frequency 3d, and each private low class frequency one, in the full exact raw normal dictionary.

Here is a blind certificate on the underlying actual incidence, without hidden edge IDs. Compute full GF(2) homogeneous signatures, group equal signatures, and check a candidate frequency threshold separating high and low. Verify that every row is all-high or has exactly one high and two low materials; every low class has a unique different low partner and the same high class in all its occurrences, reciprocally. In particular check individual row IDs, all material degrees and the frequencies, not just labels in an algebraic triangle list. Pin one entire low class of each pair to zero. These pins are necessary-existence preserving: any exact word has class-constant bits since it is odd, and within this pair both members are zero if the common high bit is one, or exactly one is one if the high bit is zero. Switching the pair to the canonical orientation in all its rows preserves exactness and changes no other row. All these pair replacements can be made simultaneously. On the accepted constructed inventory the resulting affine chart has dimension k, exactly all logical odd assignments; every cloud is exact. More generally only use the spectral payload certificate if the verifier checks the pinned chart's high projection admits the all-one reference (then obtain homogeneous high signatures relative to it), that every high material appears in exactly one payload row in this inventory, and that no low material appears in payloads. These conditions ensure the selected fraction in high payload coordinates is 1/3 for every exact target. If a check fails, return UNKNOWN for this method.

In our actual base these checks all hold, and the same remains true under the accepted exact-repeat lift considered in §6. Actual high material occurrences, not one copy of each distinct normal, induce uniform mu on the nonzero projective normals. Thus (1) proves exact NO blindly on the accepted chart. Canonical pins do not assert that every original exact word has the chosen private orientation, only that at least one would.

## 5. Independent physical fixed-gap NO proof, for all legal words

Fix an arbitrary physical Boolean word, without assuming it lies in either odd chart. In one material class view its occurrence clones as edge colors on H. Let e_min be the number of minority-color edges (ties arbitrary; rename minority color 1). Partition the vertices into V_1, all three incident edge bits 1; V_0, all 0; and B, a mixed triple. A mixed vertex has at least one ordinary failed cloud row: with the same private pair in all three rows, a 0 clone and a 1 clone cannot both give exactly one selected member.

We have 3|V_1|<=2e_min<=3d, so |V_1|<=d. No edge joins V_1 to V_0. Hence its boundary is at most 3|B|, whereas (5) gives boundary at least gamma'|V_1|. Every minority edge has its two endpoints in V_1 union B. Counting its two incidence endpoints gives

    e_min <= (3/2)(|V_1|+|B|)
          <= C |B|,
    C = 9/(2 gamma')+3/2 = 13500001.5.             (6)

Round all clones of each class to their majority bit. Distinct vertices of every H own distinct actual cloud rows, so the total number of mixed vertices over all classes is at most Q_cloud, the actual number of ordinary failed cloud rows. By (6) the total number of clone bit changes is at most C Q_cloud. Each clone has exactly one payload incidence. Therefore the rounded payload failure count is bounded by Q_payload+C Q_cloud, even if several changes touch one row. After rounding, each of the three payload copies of a logical row has the same bit pattern. Applying (3) to this majority logical word,

    3M/32 <= 3Q_log <= Q_payload+C Q_cloud <= C Q_phys,
    Q_phys >= N/(224 C).                            (7)

Now impose only actual legality W<=N/3 (selected material count). Write q_j for actual physical rows with j selected materials. The degree-three identity is 3W-N=-q_0+q_2+2q_3<=0. The B2 parity defect is D=q_0+q_2, while ordinary exact-one failure is Q_phys=q_0+q_2+q_3. Thus 2q_3<=q_0-q_2<=D and Q_phys<=3D/2. Combining with (7),

    every legal physical word has D >= N/(336 C).    (8)

This is a fixed positive constant independent of k and d. It applies to all legal words, not merely odd words, and does not rely on the blind decoder or on (1). The small explicit constant is conservative. The construction has no padding rows added merely to dilute the gap: all 21M rows serve payload or robust occurrence equality. In the asymptotic existence construction d grows, acceptance of verified H tends to one. Never call an unverified cloud expanding.

## 6. Conditional high-girth fixed-gap and exact-rank lift transfer

Use the earlier audited C3/NAV theorem in c3-native-actual-full-iid-fixedgap-loggirth-exact-rank-both-shore-uniform-mode-same-pool-series-class-connectivity-rank-up-compensation-proof-20261228.md, 30458 bytes, in the immutable earlier batch. Its applicable hypothesis is an arbitrary growing connected proper square cubic base with size divisible by 3 and fixed positive legal defect lower bound, with sufficiently large fixed polynomial lift width. It gives a jointly good accepted full independent matching-pool lift followed by verified same-type repairs: connected genuine logarithmic girth, positive constant legal gap (possibly reduced), and exact GF(2) repeated-base kernel. C3 verified the scope for this N=21M base. The legal gap is a separate theorem event; exact rank alone is not a gap-preserving theorem. No new lift sample is generated here.

The actual constructed base meets all hypotheses by §§3–5. Under a jointly accepted lift, repeated-base exact GF(2) rank implies each original signature class repeats uniformly over the sheets, hence low frequencies are L and high frequencies 3dL. Type-preserving incidence swaps preserve every row's high/low type and partner high class. Each high material still has exactly one payload occurrence, each low pair remains reciprocal, and the canonical pinned high projection remains precisely the projective parity chart. Consequently the same blind measured convolution certificate rejects exact existence. The legal positive gap in the high-girth lift follows from the separately verified earlier gap theorem, not from convolution or signature repetition. No generic solver or universal small convolution distance is claimed.

## 7. Predeclared exact finite controls

The companion replay builds k=3,4 logical projective inventories and exhausts all 128 and 32768 logical Boolean words. Their ordinary failure minima are 1 and 7. The finite H uses the three cyclic matching shifts 0,1,2 at d=3,7, rather than claiming that these cyclic graphs are an asymptotic expander family. It checks exact rational (4), every nontrivial cut of size at most d, and every binary edge word (512 and 2097152), including the minority/mixed inequality. The minimum cut ratios are 5/3 and 4/6; the maximum observed minority/mixed ratios are 3/3 and 10/4. Each base is constructed with explicit distinct actual material IDs; proper distinct rows, all degrees, connectedness, full raw GF(2) signatures, partner reciprocity and canonical pins are mechanically checked. Results:

* k=3: n=7, M=7, N=147, raw nullity 45, 42 private pair pins, pinned dimension 3; 63 high occurrences, TV=1134/7938=1/7; all 8 pinned phase words checked on all 147 physical rows, no exact target and minimum actual odd bad-row count 3.
* k=4: n=15, M=35, N=735, raw nullity 214, 210 private pair pins, pinned dimension 4; 315 high occurrences, TV=13230/198450=1/15; all 16 pinned phase words checked on all 735 physical rows, no exact target and minimum actual odd bad-row count 21.

The full many-clone physical cube is NOT exhaustively enumerated. Its uniform legal defect lower is the independent analytic (8). The controls are short-girth bases, not high-girth raw trials.
