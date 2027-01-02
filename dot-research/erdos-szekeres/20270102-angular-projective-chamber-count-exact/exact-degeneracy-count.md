# Full nongeneric exact angular merge formula and projective multiplicity deficit

For any two finite sets P,Q of distinct projective directions (m,n≥3), no generic cross-ratio assumption, strict merged configurations A∈PGL^+(2,R) avoiding matches. Let ν(A)=# of child rays mapped to parent rays, and let S={A:ν(A)≥3}. S is finite since any three distinct ray matches uniquely prescribe a projective map. Define E2=2 binom(m,2)binom(n,2) and E3_gen=3 binom(m,3)binom(n,3). Then

|M(P,Q)| = mn+E2+ Σ_{A∈S} binom(ν(A)−1,2)
= mn+E2+E3_gen − Σ_{A∈S} binom(ν(A)−1,3).

Also |W(P,Q)|=2|M(P,Q)|. Thus the precise deficit in true angular order types versus generic count equals the total binom(ν−1,3) over actual positive projective multi-matches. Four or more simultaneous matches, equivalently projective cross-ratio coincidences of the relevant rays, account exactly for all loss. No rank-profile count is inferred.

## Proof using the exact chamber topology
Reuse exact-generic-count.md's topology of G≅S¹×R² and complement chambers. Its proof that each fully labeled merged order is one open R³ cell (multiple occupied projective gaps: open convex sign cone quotient; single gap: two endpoints and positive ratio) never used genericity. Nor did the two oriented word lifts argument, the individual wall half-plane model or pair intersection positivity/homeomorphism to R. The only change is concurrent restricted lines; finite due to unique map matching any three distinct rays. Pair lines cannot coincide along any interval as sets, since then three distinct ray matches persist on infinitely many projective maps; repeated indices impossible at a true det>0 match. Within a given wall, restricted distinct lines may meet multiple at same point, but any two meeting are transverse.

On a fixed plane wall, L distinct affine lines cutting c>0 give exactly 1+L+Σ_z(k_z−1) open 2-dimensional regions, where z runs over intersection points in c>0 and k_z≥2 restricted lines pass there. This follows by inserting lines one at a time, each new line creates one base new region and one additional region per distinct previous intersection along it. A k-fold intersection contributes k−1 (once per additional line after the first). All resulting cells convex open R², unchanged.

For any A∈S with ν=r, exactly r walls meet; on each of them k_z=r−1 restricted lines meet there, contribution r−2. Sum over r walls gives r(r−2). Counting cells of the exact wall strata:
- F0=|S|, because any A with≥3 matches is a unique isolated triple intersection; may have r≥4.
- Each pair intersection line is R and each A with r matches cuts it once for each of its binom(r,2) distinct pair lines. F1=E2+Σ_A binom(r,2).
- F2=mn+2E2+Σ_A r(r−2), as above.
- F3=|M|, all open R³ by preexisting topology proof.
Compact-support Euler yields F3=F2−F1+F0 and the local term r(r−2)−binom(r,2)+1=binom(r−1,2). This proves first formula.

Each possible assignment matching three distinct child rays to three distinct parent rays in cyclic-compatible order has exactly one actual positive projective map. There are E3_gen such assignments globally. At a true A with r matches, exactly binom(r,3) assignments yield it (choose any three of its matched ray pairs). Thus Σ_A binom(r,3)=E3_gen, irrespective of higher multiplicity. Subtract and use Pascal identity binom(r,3)−binom(r−1,2)=binom(r−1,3). Therefore the generic exact count decreases strictly whenever a map with≥4 matches exists, and the formula is valid even highly symmetric sets. Every count exact finite; no external geometric realization assumption and no generic perturbation of the given rays.

## Exact actual rational controls
verify-nongeneric.py adapts independent exact restricted-wall line and strict matrix sign witness checks. For each restricted intersection it keeps rational canonical global projective matrix entries (normalizing first nonzero), enumerates all its actual matched ray pairs, verifies every repeated pair crossing count binom(k_z,2), and checks all high A multiplicities and triple assignment counts. Explicit opposite-wall rational perturbations realize strict full sign words, actual output projective slopes independently give labeled merge keys; exactly two oriented sign words per encountered merged key after global negatives. Four test banks:
- P=Q={0,1,2,3}: 40 triple-only maps and 2 fourfold maps; actual merges 134, generic deficit2.
- P=Q={−2,−1,0,1,2}: 238 triple-only,13 fourfold,1 fivefold maps; 508 merges, deficit17=13+4.
- P={−4,−1,0,1,4},Q={−3,−1,0,1,3}: 300 triple-only maps; 525 merges, deficit0.
- P={−3,−2,−1,1,2,3},Q={−1,0,1,2}: 232 triple-only,2 fourfold; 442 merges, deficit2.
Total1609 distinct true merged keys, generic deficit21, every native exact count matches formula. With formula this finite witness set is also complete on these banks, although tests alone aren't global proof. All input numbers are rational finite slope directions. Raw and source hashes:
dac8ef9ba714c05a323d766eda39ba9c697aa4dde99755e7b1487fa21fcfb882  angular_gate_chamber_count_verify_nongeneric.py
6c482ef9cb94fe959cd88e6e4ea7fc3d4bff73e913640e4966994288c7fe051f  angular-gate-chamber-count-nongeneric.json
4b79ed56b3dc5d6a503154a6adc5d5e233b90d52d2a2f4766f574d3accc36d9f  angular-gate-chamber-count-nongeneric.log

