# A5: the unrestricted many-saving staircase has an exact constant term

## Statement

For fixed integer h≥1, let c_min(K,h,r) denote the least c≥2 in the actual sharp unit-vector multipartite spherical problem (c parts of size K+h and one part of size K) that admits at least r dimension savings below the naïve K−1 free extension. Let

       α⁻(h,r)=liminf_{K→∞} c_min(K,h,r) h²/K,
       α⁺(h,r)=limsup_{K→∞} c_min(K,h,r) h²/K,
       m=r+1.

Then the unrestricted problem satisfies, as r→∞ **after** the K→∞ limits at fixed h,

       α⁻(h,r)=4(r+1)+2h+O_h(1/r),
       α⁺(h,r)=4(r+1)+2h+O_h(1/r).

In particular the previously conjectured staircase expression (sqrt(h+r+1)+sqrt(r+1))² is correct through its constant term, with rigorously controlled O_h(1/r) error. We still do not assert equality at any fixed r≥2, existence of the K limit, the coefficient of 1/r itself, a joint limit where r or h grows with K, or that unrestricted fixed-r minimizers have vanishing defects.

The new lower uses the unrestricted row-mass covariance rank obstruction and an energy-sensitive concentration argument. Positive same-part/old-column defects are allowed throughout. Their ability to move mass outside the rank-essential rows is at most square-root in their cost, so the energy budget absorbs that potential benefit by completing the square.

## 1. Scope of the limiting parameters

Fix h and take m=r+1 large (in particular h≤4r). Use the physical upper construction from the many-saving packet:

       α⁺≤(sqrt(h+m)+sqrt(m))²≤4m+2h.

Choose actual minimal-c realizations along a K→∞ sequence attaining α⁻, and pass to scalar subsequential limits θ,A,E_old,E_slack, η, where

       A=α θ²/4,   α=α⁻,
       E=E_old+E_slack,
       η=lim ||sum z_i||²/(Kδ).
 
We use the finite-K identities from the unrestricted covariance proof, with symbols also used for their scalar limits when no ambiguity:

       ξ=S²/(Kδ)→0,  ρ=M/K→1,  ℓ=hθ/2,
       M₀=A E_t(CC^T)+B/(Kδ),  R=1^T M₀1=A+E,
       u=M₀1, q=A−ℓ−ξ, d=u−q x,
       E+η+ξ=h(1−θ).

Here C_i(t)≥0 is the actual normalized old score vector on each old coordinate t, T=sum C_i with E C=x and E T=1, and B is the actual nonnegative same-part slack matrix. We have E_old=A Var(T). The symbols u,d,x remain finite vectors in the growing coordinate dimension; no coordinatewise subsequence of them is needed.

The previous rank obstruction proves in scalar limit R≥m. Combine it with energy and the physical upper α≤4m+2h:

       m≤A+E≤(m+h/2)θ²+h(1−θ).

Let γ=1−θ. Rearrangement gives

       mγ(2−γ)≤(h/2)θ²+hγ≤h/2+hγ.

For m>h, γ≤h/[2(m−h)], hence γ=O_h(1/m), E≤hγ=O_h(1/m). We also have

       A≥m−E=m−O_h(1/m),   R≤m+O_h(1).

All O_h constants hereafter may depend on fixed h but not on m. When using finite vectors at a fixed m, take sufficiently large K along the selected subsequence; vanishing scalar discrepancies may be bounded by arbitrarily small constants depending on m, and disappear on taking K→∞ first. For example one may first allow 1/m² extra slack in the displayed scalar estimates by taking large enough K. This respects the iterated order of limits.

## 2. Rank-essential heavy rows and small complement mass

At each finite K let V={v:1^T v=0,Gv=0}, dimension≥r=m−1. From the same exact free Gram equations,

       ρ||v||² = v^T M₀v−(A−ξ)(x^Tv)² ≤ v^T D_u v,

since A−ξ≥0 and M₀ symmetric entrywise nonnegative. Define the heavy set H={i:u_i>1−1/m}. Its complement O has row masses ≤1−1/m<ρ. Restriction of V to H is therefore injective: otherwise a nonzero v vanishing H violates the displayed Rayleigh lower. Thus |H|≥m−1. As total row mass is R=m+O_h(1), the heavy threshold yields

       m−1≤|H|≤R/(1−1/m)=m+O_h(1),
       u_O:=sum_{i∈O}u_i≤R−(m−1)(1−1/m)=O_h(1).

The point is not just that one can discard small coordinates, but that *all but a bounded row mass* is concentrated on only m+O_h(1) rows, despite the ambient K going to infinity.

## 3. Energy-cost bound for moving height mass onto the complement

For any set O write C_O=sum_{i∈O} C_i(t)≥0, x_O=E_t C_O, and β_O=sum_{i∈O}(B1)_i/(Kδ)∈[0,E_slack]. The exact row formula is

       u_O=A E_t(T C_O)+β_O.

Since C_O≤T pointwise, E_t C_O²≤E_t(T C_O)≤u_O/A. By Cauchy,

       |u_O−A x_O−β_O|
           = |A E_t[(T−1) C_O]|
           ≤ A sqrt(Var(T) E C_O²)
           ≤ sqrt(E_old u_O).                               (1)

This identity uses actual nonnegative old scores and is valid for any O, not only the heavy complement or a fixed support pattern.

For the rank-essential complement above, u_O=O_h(1) and A≥m−O_h(1/m). Equation (1) therefore gives x_O=O_h(1/m), using E_old+E_slack=O_h(1/m).

Recall d=u−(A−ℓ−ξ)x, with total D=sum_i d_i=E+ℓ+ξ. Its complement sum obeys

       d_O ≤ β_O+sqrt(E_old u_O)+(ℓ+ξ)x_O
           ≤ E_slack+O_h(sqrt(E_old))+O_h(1/m).

Subtracting from D and using ℓ=h/2−O_h(1/m) yields

       d_H≥ h/2−O_h(1/m)−O_h(sqrt(E_old)).

Crucially the same-part slack term cancels against part of D; it does not create a negative contribution of order E_slack. We may discard the remaining nonnegative E_old and ξ terms for this lower bound.

## 4. Free Gram Schur energy and the completed square

For any unit v perpendicular to 1, the normalized true G quadratic is at most ρ+E_slack, since the original formula subtracts ss^T and WW^T (positive semidefinite) and the operator norm of B/(Kδ) is at most its entry sum E_slack. Also the exact row identity is

       G1/(Kδ)=(constant)1−d.

Put d_perp=d−(D/K)1. The Cauchy inequality for the positive semidefinite G form, tested on unit v=d_perp/||d_perp|| if nonzero, yields the exact finite bound

       ||d_perp||²≤(ρ+E_slack) η_K,
       η_K=1^T G1/(Kδ).

On the other side ordinary Cauchy restricted to H gives

       ||d_perp||² ≥ [d_H−|H|D/K]²/|H|.

Here |H|=m+O_h(1) is bounded in K at fixed m, and D is bounded, so the K-dependent constant-subtraction tends to zero before m grows. For large m the preceding lower on d_H is positive because E_old=O_h(1/m). It follows in scalar limiting bounds that for some constants depending only on h,

       η ≥ (h/2−C_h/m−C_h sqrt(E_old))_+²
                  /[(m+C_h)(1+E_slack)].

The positive-part notation permits any finite small m as well. Using (a−b)_+²≥a²−2ab for a,b≥0 and E_slack=O_h(1/m), this implies

       η ≥ h²/(4m)−O_h(1/m²)−O_h(sqrt(E_old)/m).

For example, bound the denominator above by m+C'_h since E_slack=O_h(1/m), use 1/(m+C'_h)≥1/m−C'_h/m² for the positive h²/4 term, and bound the negative terms by their magnitudes divided by m.

Now use the **full** energy budget hγ=E_old+E_slack+η in the limit, instead of dropping defect costs. Complete the square in sqrt(E_old):

       E_old−C_h sqrt(E_old)/m≥−C_h²/(4m²).

Therefore

       h(1−θ) ≥ h²/(4m)−O_h(1/m²),
       1−θ ≥ h/(4m)−O_h(1/m²).

This proves that any possible redistribution of mean slack using nonzero defects cannot improve the constant term of the staircase.

Finally R≥m implies A≥m−E≥m−O_h(1/m). Since θ=1−γ≤1 and γ=O_h(1/m),

       α = 4A/θ²
          ≥ 4(m−O_h(1/m))(1+2γ)
          ≥ 4m+2h−O_h(1/m),

using (1−γ)^{-2}≥1+2γ. The physical upper expands as

       (sqrt(h+m)+sqrt(m))²
           = 4m+2h−h²/(4m)+O_h(1/m²).

Consequently both α⁻ and α⁺ equal 4m+2h+O_h(1/m) as claimed. This is genuinely unconditional within the original sharp multipartite family; no vanishing-defect premise entered. All narrowing of defects in this proof is a deduction from rank and the existing upper.

## 5. Independent exact controls and remaining question

The native replay tests (1) and the associated row-mass/total d/centered Cauchy identities on 1,500 rational nonnegative old second-moment banks, including 1,426 nontrivial subsets O and 1,495 nonzero off-diagonal slack banks. In 1,250 cases the nontrivial squared Cauchy comparison is explicitly tested. These synthetic moment matrices are controls of the generally valid algebraic inequality, not claimed physical realizations.

It also checks 28 true physical construction banks for h=1,2,4,7 and m=2,3,5,10,20,40,64, with exact finite unit-norm bounds and block-independent cyclically balanced old row masses. Every bank verifies the full energy identity, d total, actual row masses, heavy-row count, and true free Gram Schur bound by exact rationals. All 28 have exactly m heavy rows. Candidate scalar heights chosen numerically are accepted only by exact inequalities. Total 10,245 exact assertions.

The unresolved fixed-r staircase could fail via a finite number of positive-defect collective modes. This result excludes any such mechanism from changing even the constant term as m grows after K. The exact 1/m correction, all fixed-r thresholds, and unrestricted extremal-structure rigidity remain open.
