# Complete half-mass closure of the central-middle one-isolated-side family by actual rank deletion

## Theorem and scope

Actual same-side expanded internal one-defect double-pocket pin with anchors a,b and interior order p, nonempty left high pocket L, q, nonempty right high pocket R, r. Suppose p pure M source, q middle, r pure M sink, all right highs isolated, at least one left high nonisolated. Let t_p=t_q=t_r=1, all high fees integer≥2, H_pq≤3,H_qr≤3,H_pr≤4, true pinned G_ab≤2. Then sum_high 2^(-t_i)≤1/2.

Together with the separately proved all-high-isolate subfamily, the mirror, and the earlier necessary structure (at least one pocket all isolated in this role family), this closes the central-middle p-source/r-sink role family. Other low-role cases of the arbitrary double-pocket problem and full weighted ES remain outside scope.

This proof does not compress a prescribed rank word. It deletes two real low points, **recomputes actual geometric ranks** in a compatible chart, and proves definite rank decreases. The prior fixed-word deletion/coupling failures are not relevant to this geometric rank argument.

## 1. Actual structure and notation

Use es-double-pocket-one-isolated-side-local-Kraft-five-eighths: the entire actual stock preceding right low anchor r is compatible relative to actual anchors a,r; H_ar=3. Recompute all local ranks and two-phase words in this chart. For any high i let alpha_i=H_ai−2, beta_i=H_ir−2, h_i=alpha_i+beta_i, with ranks from the complete actual local a,r stock (including p,q). In the parent a,b, alpha_i is unchanged (same original x interval); write beta_i^g=H_ib−2.

Previously established local prefix confinement:
* p local W1=V,W2=V; q W1=V,W2=H.
* Every high's local phase1 word starts H.
* Every left high's local phase2 word starts V.
* Every right high is globally isolated and has i→r of global type R (secant slope below both parent radial slopes).
The local stock is compatible, so local pair types relative to a,r are only R,L.

The exact four local rank components (established by the synchronized projective comparison method) are alpha_i=A^-_i+A^+_i, beta_i=B^-_i+B^+_i. Phase1 increasing negative A slopes for L pair i<j updates incoming A^- (H-coordinate X_j) and outgoing B^+ (V-coordinate Y_i). Phase2 decreasing positive A slopes for R pair i<j updates A^+ (X_j) and B^- (Y_i). These are the actual slope-synchronized recurrences. In original geometry A^- is incoming Lcup rank, A^+ incoming Rcap rank; B^- outgoing Rcup rank, B^+ outgoing Lcap rank. In particular U_ir=B^-_i+1, C_ir=B^+_i+1.

The parent budget implies t_i≥h_i−1 (any local paid path a,J,r can append b and pay r; its fee1 cancels H_rb−1=1). Parent singleton gives t_i≥alpha_i+beta_i^g−1. For each right high the proved actual right endpoint rank extension beta_i^g≥beta_i+1 yields t_i≥h_i. Call a left high **discounted** precisely if t_i=h_i−1; all other highs satisfy t_i≥h_i.

Remove actual low vertices p and q, retain all high vertices and anchors a,r. The restricted actual stock remains compatible; write alpha'_i,beta'_i and its four subranks with primes, computed anew from this stock. Pair orientations and slope orders among survivors are unchanged. We prove:
  alpha'_i≤alpha_i−1 for every high;
  beta'_i≤beta_i−1 for every discounted left high.
All other rank components cannot increase under restriction.

## 2. Uniform incoming rank decrease from the common local phase1 starting H

Consider the simultaneous local phase1 L-edge scan and its high-only restricted scan, processed in the same order (skip edges incident to deleted lows for the restricted scan). All high full local words start H. At any local L event i→j with high source i (original x-earlier), **X_i was already positive before the event**. If X_i=0, its actual full word is still empty: since its final first bit is H, with no X increment it cannot have any earlier Y increment. But then Y_i=0 and the event updates Y_i≥Y_j+1≥1, emitting V as its first bit, contradiction. The H update at the event is at j, not i, so no same-event H at i can change the argument.

We induct over the events: whenever a high i is active in the full incoming rank (X_i>0), X_i≥X'_i+1. Before activation X'_i=0 by monotonicity under restriction. A low→high L event leaves restricted X unchanged, and if first activating i it establishes the invariant. At a high→high L event the source is already active by the preceding fact, so its full propagated value X_source+1 is at least X'_source+2, while restricted propagated value is X'_source+1. Taking maxima preserves the inequality, including if the target was previously inactive. All other events either do not affect that high X or increase only the full rank. At completion every high has full X≥1 by its actual starting H. Thus A^- decreases by at least one upon removing p,q. A^+ cannot increase, proving alpha'_i≤alpha_i−1.

This proof uses actual event chronology, not prefix truncation or reindexing.

## 3. Extra outgoing rank decrease at every discounted left high

Fix a left high i. Suppose B'^-_i=B^-_i (no rank drop). Choose any maximal actual R-only cup chain starting i in the restricted high-only a,r stock. Its edge length is B'^-_i; let its last vertex be u.

Show u cannot be a left high. If the chain has zero steps, then u=i; its full local W2 starts V, so full outgoing Rcup rank is positive, contradicting equality with zero. Otherwise its last edge v→u is R. At this full local phase2 event the later original endpoint u's X is updated to at least X_v+1≥1. Since u left has full local W2 starting V, a Y increment at u necessarily occurred strictly earlier than this incoming event. (This event updates Y at v, not u.) That earlier increment comes from an outgoing actual R edge u→k with k>u, processed strictly earlier in the decreasing positive-A slope scan.

This edge appends to the existing true Rcup. Indeed R pairs reverse original order in A, and k,u,v is the A horizontal order; earlier event means m_A(k,u)>m_A(u,v), so k,u,v is a strict cap in A. A preserves orientation (positive homogeneous determinant and positive denominators), reversing three vertices reverses turn, hence v,u,k is an original strict cup. Equivalently this is the exact standard outgoing Rcup recurrence's shared-endpoint slope dependency. All old chain turns unchanged; k is a new later vertex. Appending u→k gives a strictly longer actual full local Rcup from i, contradicting equality B'^-_i=B^-_i. Thus a chosen maximal restricted chain must end at a right high u.

Its length already attains full B^-_i. Append actual edge u→r: the last local R secant is below u's radial slope to r, hence strictly increasing continuation. Next append r→b: u→r is **global** R (right isolate), with slope below r's radial slope to b, another strict cup turn. Thus parent U_i,b≥B^-_i+2=U_i,r+1. If a chain were zero-step the end would have been i left, already excluded; there is no missing last edge in this step.

A maximal local cap i→r can replace its endpoint r with b without losing edges. If it is single-edge, replace by the direct edge i,b. If it has ≥2 edges, its penultimate edge v→u is local L: every interior edge of a cap ending at r is above its corresponding radial slope to r (strict decreasing slopes followed by their weighted mean), so it cannot be R, and the local stock has no M. Local L implies global L because left anchor a is unchanged (slope exceeds both slopes from a). Consequently m_vu>l_u>rho_u=m_ub, so replacing u→r by u→b preserves its actual decreasing turn; all earlier turns untouched. Hence C_i,b≥C_i,r.

Combining the actual chains gives beta_i^g≥beta_i+1. The global singleton inequality forces t_i≥alpha_i+beta_i^g−1≥h_i, contrary to discounted t_i=h_i−1. Thus equality B'^-_i=B^-_i impossible for every discounted left label. Integral monotonic ranks give B'^-_i≤B^-_i−1. The B^+ component cannot increase under restriction, proving beta'_i≤beta_i−1.

## 4. Half-mass result and optional graded rank-profile consequence

If i is discounted, both reductions imply alpha'_i+beta'_i≤h_i−2=t_i−1. If not discounted, uniform alpha reduction and beta monotonicity give alpha'_i+beta'_i≤h_i−1≤t_i−1. Therefore every high satisfies t_i−1≥alpha'_i+beta'_i. Apply the proved genuine compatible-order product Kraft to the **actual high-only a,r stock**:
  sum_high 2^{1−t_i} ≤ sum_high 2^(−alpha'_i−beta'_i) ≤ 1.
This is exactly the desired half bound.

The reductions even keep separate rank caps: with d_i=1 for discounted left highs, zero otherwise, actual alpha'_i≤alpha_i−1 and beta'_i≤beta_i−d_i. Prefix rectangles from the recomputed high-only scan may be padded with H/V bits to these nonnegative caps; they remain disjoint. The standard guillotine flattening of true dyadic rectangles preserves aggregate H/V counts, giving ordinary prefix words with exactly alpha_i−1 H bits and beta_i−d_i V bits. Thus all effective two-coordinate coefficient inequalities follow too (optional stronger conclusion). No old local prefix is retained by deleting odd occurrences; those distinct stronger representations were disproved previously.

## Deterministic native replay

Uses the fixed-seed Fisher–Yates generator of the independently proved singleton-price equivalence (48 actual eight-point seeds, real strict clones to twelve points, 2,000 final stocks). Normalize parent side above by y reflection before checking true cup versus cap components (H unaffected). All 18,000 local/global singleton prices matched; all 13,734 above-two coordinate-lowering exclusions and 2,000 greedy order replays matched. New checks: 14,000 actual incoming rank drops, 7,719 discounted-left outgoing drops; 2,551 equal-B^- cases with every maximal restricted actual Rcup terminal verified right, parent actual cup gain≥1 and cap nondecrease checked independently; 23,190 active high L-source phase1 events explicitly verified; 2,000 exact integer weighted rank bounds and 10,934 effective graded coefficient comparisons all matched. Max high weight 1/2. The optional prefix-code grade assertion is checked on actual rank caps, not old-word deletion. No dependence of proof on enumeration.
