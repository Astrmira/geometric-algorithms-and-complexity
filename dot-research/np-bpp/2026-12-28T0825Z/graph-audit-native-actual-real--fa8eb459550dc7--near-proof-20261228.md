# Ternary Fourier exact Q3 expectation from real integer-lattice residue law and global odd retraction

Companion to actual real-normal integer character feasibility, BC-shaped centered rounding and partial mod2 odd retraction. New: exact near objective of nonlinear GF3→GF2 map via ternary Fourier and measured primal/dual rank, deterministic conditional expectation. Credit standard finite Fourier and conditional expectation; C4/C7 prior actual GF2 character near objectives, C3 odd evaluation lattice related but distinct (here GF3 normal-lattice characters). No universal low queried rank or small expectation.

## 1. Actual integer residue chart → true full odd words

Actual full REAL affine chart x_i=1/3+φ(n_i). Choose ANY exact integral basis of L=Σ Z n_i by HNF, express normals c_i∈Z^d. Solve GF3 system c_i·z=−1 for all actual material IDs. Inconsistent ⇒ true exact NO (integer affine infeasible). Otherwise exact affine parameter chart

 z=b+T t over GF3

for freely uniform t∈GF3^k (T basis columns independent). Choose centered integer reps p_j∈{-1,0,1} of z_j, actual integer chart word y_i=(1+c_i·p)/3∈Z, A y=1 exactly. Now set x_i=y_i mod2 into {0,1}; this is globally ODD for ALL original rows. Because denominator3 odd,

 x_i = 1 + Σ_{j:c_ij odd} 1[z_j≠0] mod2.

Write S_i={j:c_ij odd}, f on GF3 by f(0)=+1,f(1)=f(2)=−1. Physical sign χ_i=(-1)^x_i=−∏_{j∈S_i} f(z_j). Empty product1. Product χ_iχ_l=+∏_{j∈ S_i Δ S_l} f(z_j), since f²=1. Thus actual odd nonlinear map of GF3 phase variables, not a GF2-linear retraction generally. BC-good lattice shapes yield Boolean y_i before mod2 as prior; others may still happen Boolean. No assumption all true exact targets arise via centered reps (they need not) or additional branch pins preserved by this representative selection; use FULL original normal chart, not arbitrary existence-safe pinned slice with changed offset unless separately proved.

For each actual row r choose any two of its distinct material IDs i,l. Because x odd, count3 iff x_i=x_l=1. Indicator

 δ3_r=(1−χ_i)(1−χ_l)/4.

Hence expectation of true final Q3=sum δ3_r derived exactly from three f-product expectations for S_i,S_l,S_iΔS_l plus constant. In signs it is [1+E f_product(S_i)+E f_product(S_l)+E f_product(S_iΔS_l)]/4. All actual row IDs counted once, no surrogate row objective or omitted coefficients.

## 2. Exact ternary Fourier evaluation, measured primal/dual ranks

Under any conditional prefix fixing some free t coordinates, remaining t' independent uniform GF3, update affine b and column submatrix T'. On chosen coordinate subset S, z_S=b_S+T_S t'; write r=rank T_S. Its image law is uniform on affine subspace dimension r, so direct exact evaluation of product f over 3^r distinct projected assignments is possible.

Alternative dual computation: let ζ primitive cube root. Exact Fourier coefficients for f are α_0=−1/3, α_1=α_2=2/3 (evaluate three values, sum roots unity). Expand product pointwise. Average of ζ^{ω^T z_S} over uniform free t' equals ζ^{ω^T b_S} if T_S^T ω=0 in GF3, otherwise0 (a nontrivial character of one free coordinate sums zero). Therefore

 E ∏_{j∈S} f(z_j)
 = 3^{−|S|} Σ_{ω∈ker T_S^T} w(ω) ζ^{ω·b_S},
 w(ω)=(-1)^{#{j:ω_j=0}} 2^{#{j:ω_j≠0}}.

Compute by enumerating dual kernel dimension |S|−r. Avoid numerical complex arithmetic: accumulate integer signed sums A_h of w for phase h=0,1,2. Since ω↔−ω permutes kernel and preserves w, A_1=A_2 exactly; using ζ+ζ²=−1, answer=(A_0−A_1)/3^{|S|}, exact rational (empty support gives1). All numerator bits polynomial in |S| and kernel dimension (number terms≤3^|S|, each abs≤2^|S|), denominator bits O(|S|). Hence choose cheaper of primal and dual methods, work 3^{min(r,|S|−r)}poly input/rank for each queried support. This can be useful even when |S| huge but restricted code either low rank or low redundancy. No generic such small exponent; middle rank may be exponential.

## 3. Deterministic conditional expectation of ACTUAL odd objective

Start uniform free t. In fixed order, for next free coordinate test each value 0,1,2. Update conditional b (add chosen column times value) and remove its column, so all remaining free coordinates uniform and all above formulas valid for new ranks. Compute exact E Q3 on original actual rows under each candidate via §1–2; choose smallest conditional mean (≤previous because three equiprobable choices average). Repeat. Final deterministic t yields true physical odd word, actual Q3≤floor initial E Q3. Evaluate full physical rows and weight independently. Legal trim: odd counts1/3 give W=(N+2Q3)/3, delete exactly2Q3/3 selected labels (integer for N divisible3) and D_legal≤2Q3. Thus verified exact word if E Q3<1, or measured legal near if 2 floor E Q3 below fixedgap threshold, with original promised distinction only. Failure to obtain small expectation not NO (except separate integer inconsistency).

Complexity polynomial times 3^w for measured maximum w=min(primal,dual dimensions) across ALL queried supports and conditional branches actually evaluated; ranks recomputed exactly, can stop with UNKNOWN if measured limit fails. A sufficient guarantee may bound w uniformly along prescribed order/all candidate branches, but no universal theorem. Even if initial dual dimension small, it can grow when pinning; do not assume initial rank alone bounds whole CE. Alternative exact sum of arbitrary nonnegative weighted actual row defect objectives uses same expectations, not needed here. No hidden global enumeration of t except measured support rank.

This differs from ordinary independent domain relaxation: all output words genuinely global odd by integer chart/mod2 and E Q3 exact final physical objective. It can improve coarse BC bad-row bound (which marks all potentially nonboolean readouts) by finding odd words with fewer actual count3 rows, no root metric needed. Integer feasible is necessary but not generally sufficient for exact; GF3 residue law may fail to attain any good word. No generic low support rank, low expectation, or universal NP time claim. No new stock.
