# General rank-threshold noncoordinate affine backdoor from actual nonzero-factor normal spaces

This is the general source factor extension of the earlier native C4/NAV plane-hit argument (rank-two projected row planes and greedy rank-two pins), and is related to B4's actual label-hit/density acquisition. The greedy packing principle itself is standard; the scope here is arbitrary-rank genuine affine nonzero relations, a general residual threshold t, and exact linear leaves at t=1. The strict source control compares a fixed actual factor-readout dictionary rather than every possible derived pair difference. No universal backdoor bound.

## 1. True factor normal spaces

Let a verified ordinary source bank reduce by exact affine elimination to independent binary coordinates z together with actual nonzero affine factors

    L_i z+c_i != 0.

Normal space U_i is the span of the actual coordinate normals (rows of L_i) in the binary dual of z. Output dimension and rank may vary arbitrarily. Higher-rank factors require an actual exact local source projection (or a verified existence-only strengthening); direct NAE3, for example, gives the two actual differences from one literal to the other two. Strategic source banks may reject real source solutions outside the bank; success always gives a genuine source assignment with verified private backfill.

Fix residual threshold t>=0. A subspace W of the binary dual is a rank-threshold backdoor if every actual factor has

    dim U_i - dim(U_i ∩ W) <= t.

This is exactly the dimension of its residual normal map after fixing all linear evaluations on W. Constants influence feasibility of the resulting affine factors, but not this rank threshold. No supplied target or particular fixed coordinate values.

## 2. Deterministic (t+1)-approximate minimum-rank acquisition

Start W=0. While some factor i violates the threshold, choose t+1 true normals in U_i independent modulo the current W (Gaussian elimination on actual row bases), and let Q be their span in the original dual. Add Q to W. These Q spaces have dimension t+1 and intersect the accumulated W only at zero, so all chosen spaces form a direct sum. The procedure stops after at most total initial dual rank/(t+1) steps and is polynomial. It produces a true threshold backdoor checked against every actual U_i.

Let p be number of selected spaces Q. Suppose ANY hidden threshold backdoor W* exists with dimension k. Each chosen space Q lies in an actual factor U_i. The image of U_i in the quotient dual/W* has dimension at most t. In particular the image of Q has dimension at most t, so dim(Q∩W*)>=1. Choose a nonzero vector from each intersection. Because the chosen Q's are jointly independent direct summands, these p vectors are independent even if some Q arose from the same true factor and even with overlapping original U_i. Therefore k>=p. The acquired W has rank exactly (t+1)p, at most (t+1) times the optimum backdoor rank. This is an actual noncoordinate rank acquisition: the chosen vectors may be combinations of physical coordinate readouts, not simply actual material label deletions.

A minor refinement: one can at each step add the entire r-dimensional complement inside an offending U_i independent modulo W, where residual rank r>t. Then its chosen Q has dimension r, intersects W* in at least r-t, and the intersections of all such Q again direct. Thus sum(r-t)<=k, and acquired rank sum r<= (t+1)k. The measured ratio may be better for high-rank residual factors. Both versions use the same greedy direct-sum proof; the fixed t+1 version suffices.

## 3. Linear exact leaf at t=1 and cost of enumeration

For t=1 compute W as above and choose a binary basis w_1,...,w_d. Enumerate all 2^d possible evaluation vectors (w_j(z)) on the actual free coordinates. Because the w_j independent, every profile is attainable in the affine chart before nonlinear factors; solve the corresponding linear equations to parameterize that branch. Each true factor now has normal rank zero or one, since its row space restricted to the annihilator of W has dimension dim U_i-dim(U_i∩W). A rank-zero output is constant: nonzero is automatically accepted, zero rejects branch. A rank-one output has exactly two attainable vectors, forming an affine line U; if 0 absent factor automatically true, and otherwise requiring nonzero forces the unique other vector. This is one affine equation on its residual coefficient bit (compute it by actual elimination). Add all such real affine pins, solve by Gaussian elimination and backfill; simultaneous consistency is necessary and sufficient. There are no remaining nonlinear factors after these rank-one reductions. Check all original source rows and local witness backfill on any returned solution.

Thus exact bank decision takes 2^{dim W} poly(input size) deterministic time, at most 2^{2k} poly if hidden optimum backdoor rank k. If W rank O(log N) this is polynomial; O(log²N) gives quasipolynomial. No assertion that arbitrary source factors have such a small backdoor. On strategic source banks a failure is exact only for the bank, not the original source. On an exact verified source parser the decision is genuinely exact. No fixed-gap conclusion from an exact NO without the promise.

For general t>1 the acquisition theorem is still valid, but residual rank<=t is not a generic tractability result: it may remain a nonlinear CSP. A separate verified backend is needed. The theorem is a rank modulator, not an arbitrary-rank source solver. For t=0 it simply spans all actual normals.

## 4. Strict actual common unobserved-line control

Construct an ordinary proper bounded-occurrence actual source, not claiming physical quartet provenance. Use m true occurrence bits a_i tied equal along a path; the common semantic bit is a. Per site use actual bits b_i,c_i,r_i. Enforce exactly c_i=a_i XOR b_i by the four proper signed OR3 rows forbidding each wrong triple. Force r_i=0 by four proper rows (NOT r_i OR ±s_i OR ±t_i) with all four sign choices on fresh private s_i,t_i. Add two complementary rows on (r_i,b_i,c_i), enforcing NAE. For each consecutive path pair a_i,a_{i+1}, encode equality by four proper signed rows

    (NOT a_i OR a_{i+1} OR g),
    (NOT a_i OR a_{i+1} OR NOT g),
    (a_i OR NOT a_{i+1} OR h),
    (a_i OR NOT a_{i+1} OR NOT h),

with fresh private g,h. These enforce the two actual opposite implications regardless of private bits, and every equal pair admits any private assignment. All local relations are checked by finite truth patterns; no true objective equivalence for false projections is asserted, just the exact existential source relation required by this solver.

This is a connected proper signed source with max occurrence at most twelve (each a_i in up to two equality gadgets of four positions each plus four XOR positions; b_i,c_i,r_i six; private guard/implication auxiliaries at most four/two). Distinct private labels and distinct signed rows make all rows proper. No balanced exact-five or native logarithmic-girth claim.

The exact affine parser leaves the common free bit a and the independent b_i; private bits not constraining any remaining factor are irrelevant. The actual NAE literal differences relative to the declared first literal r_i are

    v_i=(b_i, a+b_i) != 0.

Thus U_i=span(b_i,a+b_i)=span(a,b_i), all rank-two planes with the common genuine nonzero line span(a). Their joint rank is m+1, arbitrarily large. The rank-one modulator span(a) is optimal (rank zero cannot lower a rank-two factor); the greedy independent-plane procedure selects one plane, rank two, which intersects every other plane in that line, then stops. Four linear profiles suffice, and actual source backfill easy (a=1 already ensures every factor nonzero, independently of b_i). Exact original source word verification follows the displayed local rows.

For a **fixed actual individual factor-bit readout dictionary** {b_i, a+b_i} at each site, a subspace containing at least one listed nonzero readout from each factor has rank at least m: any selected list of one per site is independent, because the coefficient of the corresponding unique b_i cannot be cancelled by other sites. Hence this fixed-dictionary row-hit condition may be linearly larger than the genuine normal-space intersection requirement. This does NOT give a separation from arbitrary choice of pair differences or other noncoordinate plane methods: the third nonzero vector of each NAE plane is the pair difference b_i+c_i=a, so a baseline that expressly computes those differences can discover the common line directly and hit it with rank one. This is the point of distinguishing actual individual readout labels from the whole true plane, not a claim of hardness. The earlier native plane-hit acquisition already exploits this distinction; the present source and general-rank-threshold formulation give its precise extension.

## 5. Scope

This is a mechanical constant-factor rank modulator whenever small residual-rank backdoors exist, without a hidden target or known rank parameters. The earlier native rank-two plane-hit mother is credited; neither a new general matroid primitive nor a universal small backdoor theorem is asserted. For true affine nonzero factors the t=1 residual linear solver and exact physical/source backfill give a concrete conditional complexity bound. No stock rerun or new NP claim.
