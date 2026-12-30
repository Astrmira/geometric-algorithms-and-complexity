# Strict fixed-gap boundary of signed exact-two axis coverage and wire SDP from the actual Peres KS context system

2026-12-28 NAV, credit B4 prior exact Peres Kochen–Specker ray/context proof and rank-three anchored Gram construction (independently audited). New here is the exact obstruction specifically for NAV's signed exact-two-of-four source solver (static real pair cover, dynamic homogeneous axis-coloop closure, and local near-planar Gram rounding). Not a solver lower bound. Independent fixed finite logical replay below. No new raw stock or lift.

## 1. Independent exact finite KS base

Generate the standard Peres 33 ray directions projectively from all permutations and sign choices of

    (0,0,1), (0,1,1), (0,1,sqrt(2)), (1,1,sqrt(2)),

identifying global sign (first nonzero coordinate chosen positive). Exact counts 3+6+12+12=33. All arithmetic in Q(sqrt(2)) with exact integer/rational pair representation. Compute every orthogonal unordered pair by exact dot product0 (72), every original orthogonal triple by pairwise orthogonality (16), and the remaining orthogonal pairs not contained in any original triad (24). For each remaining pair allocate a fresh logical label with ray equal to their exact vector cross product; add one exact-one triple consisting of the two original rays and this fresh label. Thus 57 logical labels and 40 contexts (orthogonal nonzero triples). Fresh completion labels distinct as logical labels even if a geometric direction were to coincide; the unsatisfiability argument only needs the actual original pair exclusions, all of which are now supplied by some context.

An exact Boolean exact-one solution of these 40 contexts would restrict on 33 original bits to at-most-one on all 72 orthogonal pairs, exactly-one on 16 original triads. Independent deterministic DPLL of this latter finite system, no B4 stored search tree used, recomputed the actual generated rays/edges/triads and enumerated full branches with only necessary propagation: selected bit forces its orthogonal neighbors zero; original triad with one selected forces others zero; with remaining single unknown and no selected forces it one; both selected pair or triad impossible, and all-zero triad impossible. If no contradiction and unassigned bits remain, choose an actual bit by fixed occurrence-priority score and branch both 0 and1. The independent replay returned

    original rays33, pairs72, triads16, orphan pairs24, labels57, contexts40;
    all 40 context triples mutually orthogonal checked;
    DPLL47 nodes,23 branch nodes,24 conflict leaves,428 propagated units,
    max depth5, solutions0.

Thus full actual finite context system unsatisfiable, not an assumption from a named KS result. Standalone fixed logical code B2-actual-signed-exact-two-KS-Peres33-completion57-context40-exact-Qsqrt2-independent-logical-DPLL-rational-Gram-control-NAV-20261228.js reconstructs rays, actual pair/triad IDs, cross contexts, search, Gram checks. Run with Node.js, no dependencies, no raw inventory. The original Peres KS idea and prior exact context finite theorem credited B4; no external private work needed by this replay.

## 2. Strictly positive real orthogonal axes and exact rational zero-energy Gram

Use h_0=(1,2,4), h=h_0/sqrt(21). Exact Q(sqrt(2)) replay verifies dot(h_0,r) !=0 on every one of 57 actual ray labels (first success among tested integer moment-curve anchors (1,t,t^2), t=2). Let u_i be orthogonal projection of h onto ray i, namely u_i=(h dot r_i)/(r_i dot r_i) r_i. Each u_i nonzero. In every actual context (i,j,k), orthonormal directions span real 3-space, so u_i,u_j,u_k mutually orthogonal nonzero and sum h. Define unit spin vectors v_i=2u_i-h, and anchor v_0=h. Unit norms hold since <u_i,h>=||u_i||^2. Fourth anchor gives

    v_i+v_j+v_k+v_0=0.

This is a valid ALL-PLUS signed exact-two-of-four local vector plane, on four explicit actual bit occurrences. Its three Hadamard axes (pairing first local vector with next three, half sums) are

    (v_i+v_j)/2=-u_k, (v_i+v_k)/2=-u_j, (v_i+v_0)/2=u_i.

All nonzero orthogonal: local axis readouts have rank3. All exact equality wires between copies of the same ray spin and anchor can be wire-energy-zero by using identical vectors. No external "quantum solution" assertion, just explicit real vectors satisfying actual Gram equations.

Exact rational Gram also available: form unnormalized V_i=2 projection_i(h_0)-h_0, V_0=h_0 in Q(sqrt(2))^3, so Gram_plus entries (V_i dot V_j)/21. Conjugate sqrt(2)->-sqrt(2) componentwise; this is another real unit representation satisfying the same rational linear tuple/wire equations, each orthogonal ray triple remains nonzero orthogonal under conjugation. Average Gram_plus and its conjugate: entries exactly rational, PSD as average of two real PSD Grams, rank at most6. Same local axes pairwise orthogonal with squared norm strictly positive (average of positive norms). Independent exact rational replay checked all 58 unit norms (unnormalized square21), 40 vector sums, 120 local axis pair orthogonality checks, all 40 rational Gram row equations, complete rational symmetric PSD elimination rank6. This rules out an objection that zero-energy witness required floating near feasibility or an algebraic-only weak SDP point.

## 3. Actual exact-two source, equality occurrence wiring, connected growth and gap

For each motif (one finite KS base) introduce a FRESH source bit occurrence for each of the four positions of every context: first three named by its ray labels, fourth is common anchor label of this motif. Actual tuple has four distinct occurrence IDs, signs all +. For each of 57 ray labels connect all its occurrences within motif by a path of true equality-wire owners (one occurrence means no edge). This uses exactly 3*40-57=63 wire owners, because all labels occur (original ray in orthogonal contexts or completion, every completion occurs once). Connect the 40 anchor occurrences by their own path, 39 more internal wire owners. Across t motifs join last anchor of motif i to first anchor of motif i+1, for i<t. Each wire owner connects distinct bit occurrences, physically distinct private rows. All tuple owners become connected via anchor path, every bit occurs in one tuple and at most TWO equality wires (paths). This is an actual source logical inventory (not an arbitrary raw parser), with

    n=40t tuple owners, m=(63+39)t+(t-1)=103t-1 wire owners,
    d<=2.

A true sign solution with all tuple menus satisfied and all equality wires equal would define consistent ray spins s_i and anchor spin s_0 within every motif. For each all-plus exact-two tuple, s_i+s_j+s_k+s_0=0. Hence Boolean y_i=(1+s_0 s_i)/2 is a genuine exact-one word on original 40 contexts: sum context y=(3+s_0*(-s_0))/2=1. Impossible by Section 1. In fact for EVERY tuple-menu choice (tuples locally exact), each motif must have at least one unsatisfied INTERNAL ray/anchor equality wire; intermotif wire violations irrelevant to this charge. Different motifs' internal wire owner IDs disjoint. Thus b>=t true wire disagreements on any global local-menu choice. This is robust source gap with bounded occurrence.

Actual standard positive exact-two tuple/wire gadgets from prior constructive proof: each all-plus tuple 17 proper logical exact-one rows, each equality wire5, with fresh P,F,G,H force and selectors/copies. All actual logical components connected. Hence R=17*(40t)+5*(103t-1)=1195t-5 logical rows, actual proper connected 21-fold square cubic occurrence-cloud base

    N=21(1195t-5)=25095t-105.

No new compiler needed, same true menus/backfill/owner scopes. Actual per-tuple modules row-disjoint; actual wire modules overlap logical x cloud at most d=2, other/private rows once. For arbitrary physical Boolean word count U actual bad count-one rows. By prior proved allword local projection, choose true tuple states with b<=3dU (each bad tuple repairs at most2 rep bits, each incident <=d wires; bad observed wires charged <=dU). Combine b>=t to get U>=t/6. For every legal physical word D=q0+q2 and U=D+q3<=3D/2, so

    D >= t/9,
    D/N >= t/[9(25095t-105)] > 1/225855.

Fixed positive actual legal gap, connected growing base. Internal force/cloud graphs have short cycles. No raw loggirth lift generated or physical proof-load transfer claimed; prior typed-lift theorem may independently transfer gap on source image, but this is a strict shortgirth base closure/SDP countercontrol.

## 4. Why the actual real-chart coloop closure cannot progress, and planar rounding has intrinsic loss here

Assign every occurrence bit the v_i or anchor vector of Section 2 identically across all motifs. Every actual signed sum K row and every equality W difference vanishes on each of its three real representation coordinate columns. Hence these columns themselves lie in actual homogeneous spin real kernel L=ker[K;W]. Every source bit readout is nonzero on L: otherwise its vector would be zero on these columns, contradict unit norm. At each tuple the three actual axis linear functionals restricted to L are independent: any putative dependence, evaluated on the three displayed real columns, would be the same dependence of the three nonzero mutually orthogonal u axes, impossible. No static zero-axis pair identity, all 40t tuples uncovered. Every local axis is a coloop; dynamic closure has no new pin and no local dependence contradiction. This exact statement about actual real readout rank is stronger than merely supplying fractional values.

The rational Gram above (repeat occurrence rows/columns) satisfies all true source K G=0 and E=0 for wire energy. Thus the optimum wire SDP is exactly0 (PSD squared energy nonnegative). It proves no positive SDP wire lower here despite genuine actual fixed gap. The measured local near-planar hypothesis cannot in general be forced just by optimizing wire energy. In fact any feasible Gram with E=0 obeys, by proven common-hyperplane rounding followed by one-bit tuple repair,

    t <= E[b] <= d sum_v min(1,sqrt(lambda_v)),

since every output true tuple-menu choice has b>=t. So sum_v min(1,sqrt(lambda_v))>=t/2 and by Cauchy sum_v lambda_v>= (t/2)^2/(40t)=t/160. Average third local Gram eigenvalue >=1/6400 over the 40t tuples. In particular no zero-energy Gram simultaneously has local rank<=2 at every tuple. The explicit rational rank6 and real rank3 representations show even small ambient rank is not a substitute for the actual local rank2 condition. This is an intrinsic measured rounding obstruction, not just a badly chosen optimum on the same source.

Scope: strict actual positive source countercontrol to these specific signed-exact-two pair-cover/coloop/planar SDP methods. Not failure of all exact/local hull algorithms, arbitrary SDP hierarchies, all nonlinear source algorithms, or any NP/BPP lower bound. All finite ray geometry and Boolean contradiction independently checked, physical row counts and gap symbolic for t growing. No new raw sampling.
