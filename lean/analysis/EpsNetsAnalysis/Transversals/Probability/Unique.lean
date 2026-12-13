module

public import EpsNetsAnalysis.Transversals.Probability.Edge

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] [DecidableEq I]

def centered (a : Bias) (S : Finset I) (x : I → Bool) :=
  ∏ i ∈ S, (sign (x i) - a.theta)

/-- 有限二值空间上，所有不同阶的中心矩决定整个联合律。 -/
theorem equal_moments (a : Bias) (P Q : Law (I → Bool))
    (mom : ∀ S : Finset I, P.avg (centered a S) = Q.avg (centered a S))
    (y : I → Bool) : P.mass y = Q.mass y := by
  let f i x : ℝ := if x = y i then 1 else 0
  let c i := a.p*f i true + (1-a.p)*f i false
  let d i := (f i true-f i false)/2
  have lin (i : I) (x : Bool) : f i x = d i*(sign x-a.theta) + c i := by
    cases x <;> simp only [sign,Bias.theta,d,c,Bool.false_eq_true,↓reduceIte] <;> ring
  let u (S : Finset I) := (∏ i ∈ S, d i) * ∏ i ∈ univ \ S, c i
  have point (x : I → Bool) :
      (if x = y then (1:ℝ) else 0) = ∑ S, u S * centered a S x := by
    have h : (if x = y then (1:ℝ) else 0) = ∏ i, f i (x i) := by
      by_cases eq : x = y
      · simp [f,eq]
      rw [ite_eq_right eq]
      obtain ⟨i,ne⟩ := not_forall.mp (mt funext eq)
      exact (prod_eq_zero (mem_univ i) (ite_eq_right ne)).symm
    rw [h]
    simp_rw [lin]
    rw [prod_add,powerset_univ]
    apply sum_congr rfl
    intro S _
    rw [prod_mul_distrib]
    unfold u centered
    ring
  have prob (R : Law (I → Bool)) : R.mass y = ∑ S, u S * R.avg (centered a S) := by
    have eq : R.mass y = R.avg (fun x => if x = y then 1 else 0) := by
      simp [Law.avg]
    rw [eq]
    simp_rw [point]
    rw [Law.avg_sum R univ (fun S x => u S * centered a S x)]
    simp_rw [R.avg_mul]
  rw [prob,prob]
  simp_rw [mom]

theorem edge_unique (a : Bias) (n : Fintype.card I = 3) (P : Law (I → Bool))
    (marginals : ∀ S : Finset I, S.card ≤ 2 → ∀ f : I → Bool → ℝ,
      P.avg (fun x => ∏ i ∈ S, f i (x i)) =
        (a.prior I).avg (fun x => ∏ i ∈ S, f i (x i)))
    (third : P.avg (centered a univ) = 8*(1-a.p)^3) (x : I → Bool) :
    P.mass x = (a.prior I).mass x * a.density univ x := by
  have h : (univ : Finset I).card = 3 := card_univ.trans n
  apply equal_moments a P (a.edge univ h) _ x
  intro S
  by_cases small : S.card ≤ 2
  · exact (marginals S small (fun _ v => sign v-a.theta)).trans
      (a.edge_parts h small (fun _ v => sign v-a.theta)).symm
  rw [eq_of_subset_of_card_le (subset_univ S) (by omega),third]
  exact (a.edge_third h).symm

end
end EpsNets3D.Transversals.Prob
