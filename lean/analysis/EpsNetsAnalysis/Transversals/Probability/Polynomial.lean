module

public import EpsNetsAnalysis.Transversals.Probability.Projection

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

def monomial (S : Finset (Triple I)) (x : Triple I → Bool) :=
  ∏ e ∈ S, obs (x e)

/-- 布尔立方体上次数至多 D 的多重线性多项式。 -/
inductive Poly (D : ℕ) : ((Triple I → Bool) → ℝ) → Prop where
  | mono (S : Finset (Triple I)) (h : S.card ≤ D) : Poly D (monomial S)
  | smul (c : ℝ) {f} (h : Poly D f) : Poly D (fun x => c*f x)
  | add {f g} (h : Poly D f) (u : Poly D g) : Poly D (fun x => f x+g x)

omit [Fintype I] [DecidableEq I] in
theorem poly_sum {J : Type} {D : ℕ} (s : Finset J) (f : J → (Triple I → Bool) → ℝ)
    (h : ∀ i ∈ s, Poly D (f i)) : Poly D (fun x => ∑ i ∈ s, f i x) := by
  induction s using Finset.induction_on with
  | empty =>
    simpa using (Poly.smul 0 (Poly.mono (I := I) ∅ (by simp : (∅ : Finset (Triple I)).card ≤ D)))
  | @insert i s hi ih =>
    simp only [sum_insert hi]
    exact Poly.add (h _ (mem_insert_self ..)) (ih fun j p => h _ (mem_insert_of_mem p))

omit [Fintype I] in
theorem poly_statistic {D : ℕ} (S : Finset (Triple I)) (h : S.card ≤ D) :
    Poly D (M.statistic S) := by
  let c (U : Finset (Triple I)) := ∏ _ ∈ S \ U, -M.q
  have eq : M.statistic S = fun x => ∑ U ∈ S.powerset, c U * monomial U x := by
    funext x
    unfold statistic
    simp_rw [sub_eq_add_neg]
    rw [prod_add]
    exact sum_congr rfl fun _ _ => mul_comm _ _
  rw [eq]
  apply poly_sum _ (fun U x => c U * monomial U x)
  exact fun U a => Poly.smul _ (Poly.mono U ((card_le_card (mem_powerset.mp a)).trans h))

theorem poly_projection (D : ℕ) : Poly D (M.projection D) := by
  apply poly_sum _ (fun F x => M.coef F * M.statistic F x)
  exact fun F h => Poly.smul _ (M.poly_statistic F (mem_filter.mp h).2.2)

theorem zero_avg {D : ℕ} (z : M.q = 0) (f : (Triple I → Bool) → ℝ) :
    M.null.avg (fun x => (M.centeredLR x-M.projection D x)*f x) = 0 := by
  have mass (y) : M.planted.mass y = M.null.mass y := by
    have same (x) : (M.given x).mass y = M.null.mass y := by
      simp only [given,null,product,bern,rate,z,zero_mul]
    change (M.a.prior I).avg (fun x => (M.given x).mass y) = _
    simp_rw [same]
    exact Law.avg_const _ _
  have pj (y) : M.projection D y = 0 := by
    apply sum_eq_zero
    intro F hF
    have nz := (mem_filter.mp hF).2.1.ne'
    simp [coef,v,z,nz]
  apply sum_eq_zero
  intro y _
  by_cases h : M.null.mass y = 0
  · rw [h,zero_mul]
  simp [centeredLR,pj,mass,div_self h]

theorem poly_orthogonal (u : M.q < 1) {D : ℕ} {f} (p : Poly D f) :
    M.null.avg (fun x => (M.centeredLR x-M.projection D x)*f x) = 0 := by
  rcases M.pos.eq_or_lt with z|h
  · exact M.zero_avg z.symm f
  let r := fun x => M.centeredLR x-M.projection D x
  change M.null.avg (fun x => r x * f x) = 0
  induction p with
  | mono S hs =>
    let c (U : Finset (Triple I)) := ∏ _ ∈ S \ U, M.q
    have eq (x) : r x * monomial S x =
        ∑ U ∈ S.powerset, c U * (r x * M.statistic U x) := by
      have rep : monomial S x = ∏ i ∈ S, (obs (x i)-M.q + M.q) := by simp [monomial]
      rw [rep,prod_add,mul_sum]
      apply sum_congr rfl
      intro U _
      unfold c statistic
      ring
    simp_rw [eq]
    rw [Law.avg_sum _ _ (fun U x => c U * (r x * M.statistic U x))]
    apply sum_eq_zero
    intro U hU
    rw [Law.avg_mul,show M.null.avg (fun x => r x * M.statistic U x) = 0 from
      M.projection_orthogonal h u U ((card_le_card (mem_powerset.mp hU)).trans hs),mul_zero]
  | smul c _ ih => simp_rw [mul_left_comm (r _) c, Law.avg_mul, ih, mul_zero]
  | add _ _ ih ig => simp_rw [mul_add,Law.avg_add,ih,ig,zero_add]

end Experiment

end
end EpsNets3D.Transversals.Prob
