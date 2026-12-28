# Approximate residual-projector locality obstruction: arbitrary small core, every small-offblock partition has a giant effective block

2026-12-28 NAV. Strengthens immediately preceding exact locality boundary on the same analytic actual connected logarithmic-girth easy YES family. No new raw or stock tuning. Quantifies over every real orthogonal core and every actual material partition. This is a method boundary for measured small-offblock packet decomposition, not a general approximate or exact solver lower.

## 1. Actual repeated-normal family and uniformly conditioned logical coordinate bank

Use the verified preceding note
`B2-native-actual-exact-orthogonal-core-residual-projector-locality-obstruction-bounded-degree-expander-logical-edge-slack-positive-cloud-loggirth-YES-giant-rank-proof-NAV-20261228.md`.
For fixed degree d>=3, a connected simple d-regular source graph G on n vertices satisfies cut(S)>=gamma |S| for |S|<=n/2, gamma>0 fixed. Each actual source edge e={v,w} has positive logical row (x_v,x_w,s_e), private slack. All logical x_v are independent homogeneous real coordinates; s_e=-x_v-x_w. Standard proper connected square cubic occurrence-cloud compiler has 21R materials and rows, R=dn/2; each logical z of degree d_z has 3d_z payload clones and 2d_z cloud private pairs, with each pair a+b=-z. Exact real/GF2 nullities both n+6R. Prior verified C3 deterministic cyclic exact-rank girth amplification to polynomial width L gives actual N=21RL, true logarithmic incidence girth, full real kernel exactly repeated base kernel. This follows from exact GF2 rank and real/GF2 base rank equality. Actual YES all x=0, slacks1, private cloud pairs (1-z,0) repeated.

Let K be this actual real homogeneous kernel and M=P_K. For each source vertex v let F_v be its actual 3dL material clones, and f_v=1_{F_v}/sqrt(3dL) in the physical coordinate space. For each source edge e let F_s(e) be the 3L material clones of s_e, f_s=1_{F_s}/sqrt(3L). Every group consists of identical normal readouts on K. These are actual disjoint supports, and the vectors f_v are orthonormal. For any vector of real logical x values, pick the homogeneous physical completion h by s_e=-x_v-x_w and each cloud a=b=-z/2, then repeat on every sheet. It is in K by actual row equations. Since a logical z contributes 3d_z clones and 2d_z cloud pairs, its complete squared norm contribution is (3d_z+d_z)L z²=4d_z L z². Thus

    ||h||² = 4L [d Σ_v x_v² + Σ_{e={v,w}} (x_v+x_w)²]
           <= 12dL Σ_v x_v².

The equality uses actual distinct private cloud pairs even for logical degree1. Let F be the linear isometry whose columns are f_v. F^T h=√(3dL) x. Hence F^T restricted to K admits a linear right inverse J of norm <=2 (choose x=y/√(3dL) and the above completion). For every y in R^n, ||y||² = <F y,J y> = <M F y,J y> <= 2||MF y|| ||y||. Consequently

    F^T M F >= I/4.                                            (1)

No coordinate conditioning is inferred from a rank statement alone.

## 2. Dominant-block lemma for repeated normal groups

Choose ANY real orthogonal core U⊂K of dimension k, projector P_U, and residual orthogonal projector R0=M-P_U. Let {B} be ANY partition of actual material labels, with coordinate projectors P_B, and let

    D0 = Σ_B P_B R0 P_B,   ||R0-D0||op <= δ <= 1/(1000d).       (2)

For any union C of partition blocks, ||P_C R0 P_{C^c}||op<=δ, since the corresponding cross compression of D0 vanishes. This also holds for each individual block.

For any group F0 of repeated normal labels, write f=1_{F0}/√|F0|, r=R0 f, q=||r||². Repetition on K persists on the orthogonal subspace im R0, so R0 e_i=r/√|F0| for every i∈F0. In particular (R0)_{F0,F0}=q J/|F0| (J denotes all-ones matrix here). For any union C of whole partition blocks with p=|F0∩C|/|F0|, the cross submatrix on F0∩C and F0\C has operator norm exactly q√(p(1-p)). By (2),

    q√(p(1-p)) <= δ.                                          (3)

If q>0 and δ<√3 q/4, some unique block B has fraction p_B>1/2. Indeed otherwise either one block has fraction in [1/4,1/2], or accumulate blocks all of fraction<1/4 until their union has fraction in [1/4,1/2]; both contradict (3). Applying (3) with the dominant block gives

    1-p_B <= 2δ²/q².                                          (4)

Moreover, repetition implies the exact VECTOR identity R0 P_B f=p_B r. Therefore

    p_B ||P_{B^c} r|| = ||P_{B^c} R0 P_B f||
                       <= δ ||P_B f|| = δ√p_B,
    ||P_{B^c} r|| <= √2 δ.                                   (5)

In particular the residual-vector leakage is small without a dimension multiplier. The fraction bound (4), not (5), will later be used on the disjoint original group vectors.

## 3. Source expansion enforces one large dominant block

Set r_v=R0 f_v. By (1), ||M f_v||²>=1/4. Call a vertex bad if ||r_v||²<1/8. Orthogonal decomposition M=P_U+R0 gives ||P_U f_v||²>1/8 for each bad vertex. Since f_v are orthonormal, Σ_v ||P_U f_v||²<=tr P_U=k. Therefore there are s<=8k bad vertices. Every good vertex has q_v>=1/8 and hence a unique dominant block B(v) by section 2, because δ<=1/(1000d), d>=3.

Suppose adjacent good vertices v,w have different dominant blocks. We compute the actual normalized slack relation using logical homogeneous equality and exact repeated readouts:

    R0 f_s(e) = -(r_v+r_w)/√d.

On B(v), by (5) and triangle inequality,

    ||P_{B(v)}(r_v+r_w)|| >= ||r_v|| - ||P_{B(v)^c}r_v||
                                      - ||P_{B(v)}r_w||
                            >= 1/√8 - 2√2 δ >= 1/3.

The last inequality holds for δ<=1/3000. The same lower bound holds on disjoint B(w). Thus r_s=R0 f_s has norm at least 1/(3√d) on EACH of these two blocks and squared norm q_s>=2/(9d). Because δ<=1/(1000d)<√3 q_s/4, section 2 applies also to the repeated actual slack group. Its unique dominant block must leave at least one of B(v), B(w) outside; (5) would give 1/(3√d)<=√2δ, impossible. Therefore adjacent good vertices always have the same dominant block. This uses the noncancellation guaranteed by their disjoint dominant supports, not any assumed sign of r_v·r_w.

Suppose k<gamma n/(32d), so ds<=8dk<gamma n/4. Remove bad vertices from the actual source graph. Exactly the preceding exact locality giant argument applies: if no component has size>n/2, a union T of components with n/4<=|T|<=n/2 exists (remaining volume>3n/4), contradicting cut(T)<=ds<gamma n/4. For its unique giant G1, the other components' union has <= ds/gamma vertices by expansion. Hence

    |G1| >= n-(1+d/gamma)s >= n-(8+8d/gamma)k.

Every giant vertex has the same dominant actual material block B* by connected source edge paths.

## 4. One actual block has polynomially many eigenvalues near 1

Let E be the linear span in physical space of normalized f_v with v∈G1. By (4) each such vector has ||P_{B*^c} f_v||² <=128δ². These original vectors have pairwise DISJOINT physical coordinate supports, still disjoint after restriction outside B*. Thus for every h∈E,

    ||P_{B*^c} h|| <= √128 δ ||h|| <= 12δ ||h||.               (6)

This is an operator estimate on the entire span justified by disjoint supports, not an inference from arbitrary individual-vector estimates. Let E1=E∩ker P_U, dimension at least |G1|-k. By (1) and P_U h=0, ||R0 h||=||M h||>=||h||/2 for all h∈E1. Consequently ||R0 P_{B*} h|| >= (1/2-12δ)||h||. By (6), P_{B*} is injective on E1. Its image E2=P_{B*}E1 has dimension >=|G1|-k. For nonzero g=P_{B*}h∈E2, the actual block compression D*=P_{B*}R0 P_{B*} has Rayleigh quotient

    <g,D* g>/||g||² = ||R0 g||²/||g||²
                    >= (1/2-12δ)² >= 1/16.

The last constant is deliberately loose and valid since δ<=1/3000. Min-max gives at least |G1|-k eigenvalues λ>=1/16. But R0 is an exact projector, so

    D* - D*² = P_{B*} R0 P_{B*^c} R0 P_{B*}

has operator norm <=δ² by (2). Thus every such eigenvalue obeys λ(1-λ)<=δ² and 1-λ<=16δ². The actual residual block has at least

    n - (9+8d/gamma)k

eigenvalues >=1-16δ², in particular above 1/2.

This stronger approximate locality theorem applies even to arbitrary real orthogonal cores and partitions not generated by an acquisition algorithm. If k is polylog(N), the guaranteed local effective dimension is polynomial in N because N=21RL with L polynomial in n. In the previous packet-net theorem using actual block high eigenspaces at threshold <=1/2, neither exact nor sufficiently-small-operator-offblock low-rank packet decomposition is universally available, even on easy YES. If δ is larger than the explicit threshold 1/(1000d), or one uses nonorthogonal, overlapping, nonlinear, or other problem-specific decomposition, this result makes no claim. It does not exclude near acquisition by other algorithms, nor imply any NP/BPP inclusion or hardness. No raw sample used.
