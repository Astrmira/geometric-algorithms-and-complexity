# Structural limit of whole-phase uniform conditional drift: target density by Plotkin shortening

December 28, 2026. Exact method boundary for the PARTICULAR law which uniformly resamples a phase translation from the full phase space conditional only on a failed row's nonzero restriction. Extends earlier actual correlated drift results; credit classical binary-code Plotkin counting bound. Does not restrict smaller annihilator move spaces, arbitrary banks, joint drift laws, non-Hamming potentials or general algorithms.

## 1. Exact drift formula

Use actual odd affine phase chart (or verified odd parametrization with affine retained rows/selected bank), phase dimension d. Weight1 on each selected distinct nonzero actual normal label; normal bank includes every nonzero label of every retained physical row plane. Let W be total unit weight (number of selected labels), D(h)=sum_l 1[l(h)=1] for target phase displacement h=z+z*. Assume ALL original rows retained and true target set T consists of phases exact on original physical rows, nonempty. At any z not in T, some physical row failed (odd count3). Its plane P rank r=1 or2, h restriction eta nonzero causing exactly two occurrence flips. Rank0 ever-bad row would forbid any true target, excluded; always-exact rows need no move.

Chosen law: v UNIFORM on whole GF2^d conditioned on nonzero v|P (annihilator U=0), not a local subspace. Every norm outside P flips with prob1/2 by conditional linear independence. Nonzero norm in P flips with alpha=2^{r-1}/(2^r-1). Thus exact conditional target Hamming drift
E Delta(h) = (1/2) sum_l chi_l(h) + (alpha-1/2) sum_{l in P, l!=0} chi_l(h)
= W/2 - D(h) - c_r.
Here inside rank2 plane all three nonzero labels have chars summing -1 at nonzero eta; alpha=2/3 gives c_2=1/6. Rank1 its sole nonzero char -1,alpha=1 gives c_1=1/2. Actual repeated occurrence in rank1 does not alter the selected distinct unit normal weights. No coset estimate here; this is exact even for arbitrary outside dictionary. The formula applies for every true target z* and actual wrong current phase z for its chosen failed row.

Suppose this whole-phase law has STRICT negative drift required uniformly for every pair true target/current wrong (at least the selected failed row law, or all actual failed row laws as previous certificate). Then
D(h) > W/2-c_r >= W/2-1/2.
Because D,W integers, D(h)>=ceil(W/2). For W even this is W/2; for W odd strictness excludes floor(W/2). If only nonpositive drift required, rank1 allows equality at W/2-1/2, so minimum distance floor(W/2); use two-coordinate shortening instead of one below. For rank2 alone nonpositive already gives ceil(W/2). This is the exact special-law drift threshold, not a universal target-distance condition.

## 2. Multiple-target subgroup invariance and quotient code

Define short displacements L={h:D(h)<W/2} and their generated linear subgroup H=span L. If h short and z* any actual true target, z*+h MUST also be true: otherwise it is wrong, has failed row, violates the required drift threshold for pair z*,z*+h. Thus T+h subset T for each h in L; translation bijective and finite gives equality, and composing translations yields T+H=T. Nonempty true target set is union of full H cosets. This uses target-safe condition relative to EVERY true target, not just one designated unknown comparator, and all actual rows retained so non-target indeed wrong/failed. For a near-paid stopping set instead, such invariance would require target-safe drift for every point of that set, not silently assume it.

Pick one phase representative of each H coset. For two distinct reps their difference not in H, hence not in L, so D(rep1+rep2)>=W/2. Map each to length W binary word consisting of its selected actual affine-readout bits (offsets cancel in differences). Distances exactly D; reps distinct in code because distance positive if W>=1. No injectivity of entire phase chart assumption needed; its selected-bank zero-direction differences already inside H. Number of these words is quotient size M=2^{d-dim H}.

Elementary shortening/Plotkin: fix one coordinate value by pigeonhole, retaining at least M/2 codewords, then remove that fixed coordinate. Remaining length n=W-1, same pair distance >=W/2. For C shortened codewords with pair distance at least delta>n/2, sum unordered pair distances >=C(C-1)delta/2 and <=n C^2/4 (per coordinate at most C^2/4 differing pairs). Thus C(2delta-n)<=2delta, giving C<=2delta/(2delta-n)<=W with delta>=W/2. Hence
M <=2W.
Trivial singleton cases fit; W=0 has no nonzero retained row-plane weight and is not the asserted law. Nonpositive rank1 case with W odd: shorten two coordinates (if W>=2) and min distance floor(W/2) gives denominator>=1, M<=4W; W=1 handle directly. Strict case above already strongest.

Since nonempty T includes an H coset, target density |T|/2^d>=|H|/2^d=1/M>=1/(2W). Therefore under this PARTICULAR global drift condition, plain uniform phase sampling already finds a true exact target with inverse-polynomial probability in selected dictionary size, with actual verification. If target unique, H must zero, so 2^d<=2W and d<=1+log2 W. Thus this full-phase resampling certificate cannot itself justify nontrivial large-rank unique-target progress; any high-d case requires many true targets and inverse-poly sampling already succeeds. The earlier local annihilator law with different U per row is NOT covered. This is not a lower on other drift, other potential, or solving actual promise instances.

## 3. Optional integer-weight generalization

If weights are nonnegative INTEGER repeated-readout multiplicities, let W be their sum and C be any verified uniform upper on magnitude of possible negative local correction, e.g.
C=max_P (alpha_P-1/2) sum_{l in P,l!=0} w_l.
The exact formula becomes E Delta=W/2-D+(alpha-1/2)sum_P w_l chi_l(h). Nonpositive drift implies D>=W/2-C at wrong/target pairs. Generate H from differences D<W/2-C, same invariance. Quotient representatives as binary words of length W by repeated coordinates. Shorten t integer coordinates with 2C<t<=W (if possible): retain >=M/2^t, new length W-t, min delta>=W/2-C, Plotkin denominator t-2C>0. Gives M<=2^t (W-2C)/(t-2C) <=2^t W/(t-2C), minor degenerate M<=1 separately. Thus measured constant C and polynomial integer W again inverse-poly target density. Rational weights could be scaled but W then may be huge, no efficiency conclusion; if C large or no feasible t, bound useless. No broad weight structure claim.

## 4. Fixed exact formula controls

Standalone companion exhausts d3 selected unit dictionaries containing rank1 or rank2 fixed row-plane nonzero labels (64 and16 dictionaries), checks exact expected drift by enumerating all uniform-conditioned full moves and every viable h restriction. Also 10 fixed d4 dictionaries per rank. In total 256+96+80+120=552 exact drift calculations match constants -1/2 and -1/6. Separate d5 control uses full nonzero dictionary of first3 dimensions (W7), six high-pair planes with one true phase in those dimensions and two unconstrained private phase bits. Four targets, exactly four short shifts, H dimension2, quotient8, true density1/8, shortening bound2W=14. Exact invariance and all quotient distances checked. This is geometry only, no new physical raw. Earlier actual affine carrier full group dictionary W=2^k-1, distances 2^{k-1}, unique target per group, consistent with bound; growing rank uses local rather than whole-phase conditional law.

Scope: exact method boundary for full-uniform conditional move law with unit/controlled integer weights and uniform target-safe drift. No generic target density, arbitrary correlated drift impossibility, fixedgap solver or NP inclusion.
