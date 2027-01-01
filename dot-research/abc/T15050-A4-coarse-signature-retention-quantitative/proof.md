# A4 cluster refinement forces macroscopic coarse-cell mass redistribution

## Theorems and scope

This is a quantitative strengthening of A4-multicluster-additive-retention-obstruction, which ruled out retaining one full coarse unit under a smooth same-scale r≥4 clone replacement. Here we define an intrinsic **old-signature mass** of ANY global fine carving, not only a proposed sum of old and added points, and bound it away from one. A simple exact dual gives a substantially sharper bound when the two outer fan intervals are short compared with the middle interval.

Fix 0<d<1 and the strictly convex coarse pentagon
      v₀=(0,0), v₁=(2,1), v₂=(4−2d,2), v₃=(−4+2d,2), v₄=(−2,1).
Replace v₀ by a_t=(εt,ε²t²), t=0,…,r−1, for a fixed integer r≥3 and sufficiently small ε>0. As in the earlier proof this fine n=r+4 stock is genuinely strictly convex. Write
             η=d/(2−d)>0.
The ratio η is the sum of the two extreme far-slope gaps divided by the middle far-slope gap.

For any nonnegative line-null A4 carving ρ of this fine stock (if such a global carving exists), let α=ρ(S), where S is the fine-core coarse-signature region: every chord a_t→v₁ or a_t→v₂ has p on its outside side, every chord a_t→v₃ or a_t→v₄ has p on its cap side, and p is outside the thin full cluster cap A of [a₀,a_{r−1}]. Every fixed strict coarse A4 representative has exactly these signs for small ε. Thus α is the amount of old one-unit signature that has survived even if the actual point locations change freely. Always α≤1. Let β=1−α.

**General quantitative bound.** If r>3+2η, for sufficiently small positive ε every such ρ satisfies
       β ≥ [r−3−2η−o(1)] / [(2+η)r−4−3η−o(1)],          (1)
where the two o(1) tend to zero with ε for fixed r,d. Explicitly there is τ_ε≥0 with τ_ε→0 for which the numerator subtracts 2τ_ε and the denominator subtracts τ_ε, as proved below. For fixed d and then r→∞ this demands redistribution of at least 1/(2+η) of the old unit whenever fine carvings exist. For the particular previous pentagon d=1/2, η=1/3, the limiting lower bound is 3/7.

**Short-extremes exact bound.** If
                         η(r−1)<2,                        (2)
then for all sufficiently small positive ε, with no o(1) in the conclusion,
                  α ≤ (r−1)/(2(r−2)).                     (3)
This follows from a natural pointwise dual involving only four fan counts, the thin cluster cap, and two extreme endpoint events. For d chosen as a function of r satisfying (2), its necessary moved mass tends to one half as r grows. We do not claim a general matching construction, nor that arbitrary large fine stocks admit any carving. The bound is a necessary condition on actual positive solutions. The finite exact certificates below demonstrate nonvacuity and sharpness on many literal stocks.

## 1. Intrinsic fan counts and exact mass identities

Let C_tj be the forward/right cap of chord a_t→v_j inside the fine polygon, t=0,…,r−1, j=1,…,4. For fixed t the four caps are nested increasingly; for fixed j they are nested decreasingly as t increases. Define
     h_j(p)=Σ_t 1_{C_tj}(p) ∈{0,…,r}.
Thus each h_j is the length of the initial block of included t thresholds, and
                   0≤h₁≤h₂≤h₃≤h₄≤r.
On the strict fine K₂ core, h₂≤r−1 (a_{r−1}→v₂ is an ear chord) and h₃≥1 (a₀→v₃ is the complementary ear chord). Consequently define
    G=(h₂−h₁)+(h₄−h₃),   M=h₃−h₂,
    B_L=1_{h₂=0},       B_R=1_{h₃=r}.
Both G,M are nonnegative integers, G+M=h₄−h₁≤r. On B_L or B_R we have M≥1. If both B_L=B_R=1, then M=r, G=0, h₁=0,h₄=r.

The absolute fine cap masses are B_n(ℓ)=max(0,min(ℓ−2,n−4)) with arc length ℓ=r−1−t+j. Direct subtraction yields
    ρ(C_t1)=max(0,r−t−2),
    ρ(C_t2)=r−t−1,
    ρ(C_t3)=r−t,
    ρ(C_t4)=min(r−t+1,r).
In particular
      ρ(total)=r,     ρ(A)=r−3,
      ∫G dρ=2(r−1),  ∫M dρ=r,
      ∫B_L dρ=1,     ∫B_R dρ=1.                           (4)
The last identities follow from the mass of the first C_02 and last C_{r−1,3} respectively. The double-bad event B_L=B_R=1 is precisely the signature specifying all four endpoint fan sides. It cannot occur inside A for sufficiently small ε, by the thin-cap bound (6) below. Thus S is that event on the actual strict core, and α=ρ(S)≤1. Every p∈S has G=0,M=r, and contributes to both B events.

## 2. The two geometric switch bounds

The far slopes s_j=(v_j)_x/(v_j)_y are 2, 2−d, −(2−d), −2. The middle gap is s₂−s₃=2(2−d), each extreme gap is d, so η=d/(2−d). For p=(X,Y) the exact cap predicate is identical to the earlier obstruction:
        p∈C_tj iff X>εt+σ_tj(Y−ε²t²),
        σ_tj=((v_j)_x−εt)/((v_j)_y−ε²t²)=s_j+O(ε).
All estimates are uniform for each fixed finite r,d.

Call p good if B_L=B_R=0, hence h₂≥1 and h₃≤r−1. At any good p in the fine hull, membership in C_02 and nonmembership in C_{r−1,3} first imply X−s₂Y>0 and X−s₃Y≤O(ε) (using the bounded fine hull to control the σ residual). Since Y≥0 and s₂−s₃>0, they force Y=O(ε), X=O(ε). With
                      Z_j=(X−s_jY)/ε
the exact comparison is Z_j>t+e_tj with |e_tj|≤K_{r,d}ε, uniformly. The threshold counts give
      Z₂∈[h₂−1−Kε,h₂+Kε],  Z₃∈[h₃−1−Kε,h₃+Kε],
      Δ:=Z₃−Z₂ ≤ M+1+2Kε ≤ r−1+2Kε.
The left G switches occur only at integers in the expanded interval [Z₁−Kε,Z₂+Kε]; the right switches similarly in [Z₃−Kε,Z₄+Kε]. Their total unexpanded length is ηΔ. A real interval of length x contains at most x+1 integers. Therefore on every good p,
                   G ≤ 2+η(M+1)+τ_ε,                     (5)
where for example τ_ε=(2η+4)Kε suffices. If condition (2) holds, each of the two extreme intervals has length at most η(r−1+2Kε)/2 +2Kε<1 for small ε. Hence each contains at most one integer, so the improved good rule is **G≤2**. It is an exact integer count on actual finite positive ε, not an asymptotic rounding assumption.

Independently, every p∈A lies in the tiny convex local chain cap with 0≤Y≤(r−1)²ε². There all Z_j equal X/ε+O(ε); the cap threshold errors are O(ε) as well, directly from its local height bound. Every switch of any threshold from j1 to j4 must therefore lie in an interval of length O(ε)<1 around X/ε. Thus, even without the good condition,
                           G+M≤1 on A.                   (6)
It follows immediately that the double-bad event M=r cannot be inside A for r≥3. Both (5) and (6) allow points arbitrarily close to cap thresholds; no weak limiting no-tie assumption is needed.

## 3. General bound (1)

Remove the actual mass α on S from ρ, leaving ν=ρ|_{S^c}. It has total r−α, still has A mass r−3, and satisfies
    ∫G dν=2(r−1),   ∫M dν=rβ,  ∫B_L dν=∫B_R dν=β.
The total mass outside A is 3−α=2+β. Let B be the ν mass of the bad part outside A (where either B event is one); B≤2β. On it ∫M≥B and G≤r−M. On good outside A use (5). On A use G≤1 from (6). Since all M terms are nonnegative, their total on the good outside is at most rβ minus the M mass on bad outside. Combining,
 ∫G dν
  ≤ r−3 + (2+η+τ_ε)(2+β−B) + ηrβ + rB −(1+η)∫_{bad outside}M dν
  ≤ r−3 + (2+η+τ_ε)(2+β) + ηrβ +(r−3−2η−τ_ε)B.
For r>3+2η and sufficiently small ε the last coefficient is positive. Substitute B≤2β, obtaining
   2(r−1) ≤ r+1+2η+2τ_ε + [(2+η)r−4−3η−τ_ε]β.
This is precisely (1), with positive denominator for small ε. No assumption about the existence of exact retaining representatives is used: S is intrinsic to the full fine stock, and the proof removes whatever mass the actual carving placed there.

## 4. Simple exact dual in the short-extremes regime

Assume (2). On each physical strict core point define the linear combination of cap indicators
                   L=2−G−1_A+(r−3)(B_L+B_R).              (7)
We claim the exact pointwise inequality
                   L ≥ 2(r−2)1_S.                        (8)
If both B events vanish, the good rule G≤2 and the thin rule G≤1 on A give L≥0. If exactly one B event holds, M≥1, so G≤r−1; outside A this gives L≥0, and on A the stronger G≤1 gives L≥r−3≥0. If both events hold, it is precisely S: it is outside A, G=0, so L=2+2(r−3)=2(r−2), equality in (8). This proves (8) exhaustively. Boundary chord points have zero mass and need not be assigned a cap tie convention.

Integrating using (4),
   ∫L dρ=2r−2(r−1)−(r−3)+(r−3)·2=r−1.
Thus (8) yields (3). The inequality is an exact finite dual certificate whose coefficients depend only on r, not positional perturbations, in its stated slope regime.

The equality mechanism also exposes why rearrangement is unavoidable. Any optimal carving attaining (3) can place positive mass only on equality points of (8). Outside S, good external mass must have G=2; good internal A mass must have G=1; a single-bad exterior point must have G=r−1 and M=1. These are genuine constraints on the allowed physical measure, much stronger than merely failing the full old unit retention. They suggest a possible finite chain/interval transport construction but no general matching lower is proved here.

## 5. Native exact sharp stocks and wider-slope contrast

The certificate records literal rational banks with ε=1/10000 and d=1/2 or d=1/10, r=3,…,10. For every bank, the verifier enumerates ALL actual strict core cells by exact rational clipping, verifies distinct full cap signatures and strict signs, and independently replays both a nonnegative rational full carving and a rational LP dual bounding its optimal α. The dual is a vector on the actual cap constraints (plus total), checked pointwise over every physical cell, so its certified optimum is exact, not inferred from a numerical solver. All primal physical vertex-triangle loads are checked directly as well.

For the d=1/10 stocks, the exact optimum α sequence at r=3..10 is
      1, 3/4, 2/3, 5/8, 3/5, 7/12, 4/7, 9/16.
Every one is genuinely equal to the theorem's upper (3). For d=1/2 it is
      1, 3/4, 2/3, 5/8, 3/5, 3/5, 3/5, 3/5.
The first five are the same formula; the last three give an actual wider-slope contrast (larger optimum than extending formula (3) beyond its stated regime). This explicitly falsifies any claim that the formula is universal over d. The certificate used a numerical LP only to discover the rational vectors; verification uses no LP or numerical comparisons.

The exact bounds above concern OLD SIGNATURE MASS of actual fine positive A4, not general optimization of all convex stock shapes and not unrestricted A4 existence. Finite sharp cases do not settle all r. The general quantitative argument (1) remains valid at wider fixed slopes when r>3+2η, but its asymptotic bound need not be attained.
