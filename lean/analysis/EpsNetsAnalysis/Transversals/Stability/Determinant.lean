module

public import EpsNetsAnalysis.Transversals.Stability.Active
public import Mathlib.LinearAlgebra.Matrix.NonsingularInverse

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {A : Type} {B δ : ℝ}


theorem product_diff (S : Finset A) (u : 0 ≤ δ) (b : 1 ≤ B)
    {f g : A → ℝ} (h : ∀ i, |f i| ≤ B) (l : ∀ i, |g i| ≤ B)
    (a : ∀ i, |f i-g i| ≤ δ) :
    |(∏ i ∈ S,f i)-(∏ i ∈ S,g i)| ≤ (2*B)^S.card * δ := by
  have p : 0 < B := by linarith
  induction S using Finset.induction_on with
  | empty => simpa using u
  | @insert i S m ih =>
    have y : |∏ j ∈ S, g j| ≤ (2*B)^S.card := by
      rw [abs_prod]
      exact (prod_le_prod₀ (s:=S) (fun _ _ => abs_nonneg _)
        (fun j _ => (l j).trans (show B ≤ 2*B by linarith))).trans_eq (by simp)
    rw [card_insert_of_notMem m,pow_succ,prod_insert m,prod_insert m,
      show f i*(∏ j ∈ S,f j)-g i*(∏ j ∈ S,g j) = f i*((∏ j ∈ S,f j)-(∏ j ∈ S,g j))+
        (f i-g i)*(∏ j ∈ S,g j) by ring]
    apply (abs_add_le _ _).trans
    rw [abs_mul,abs_mul]
    have x := mul_le_mul (h i) ih (abs_nonneg _) p.le
    have z := mul_le_mul (a i) y (abs_nonneg _) u
    have t := mul_le_mul_of_nonneg_right b (show 0 ≤ (2*B)^S.card*δ by positivity)
    linarith only [x,z,t]

variable [Fintype A] [DecidableEq A]

theorem det_diff (u : 0 ≤ δ) (b : 1 ≤ B) {F G : Matrix A A ℝ}
    (h : ∀ i j, |F i j| ≤ B) (l : ∀ i j, |G i j| ≤ B)
    (a : ∀ i j, |F i j-G i j| ≤ δ) :
    |F.det - G.det| ≤ (Fintype.card (Equiv.Perm A):ℝ) * (2*B)^(Fintype.card A) * δ := by
  rw [Matrix.det_apply,Matrix.det_apply,←sum_sub_distrib,mul_assoc]
  refine (abs_sum_le_sum_abs _ _).trans ((sum_le_sum
    (g:=fun _ => (2*B)^(Fintype.card A)*δ) ?_).trans_eq (by simp))
  intro σ _
  have y := product_diff univ u b (fun i => h (σ i) i)
    (fun i => l (σ i) i) (fun i => a (σ i) i)
  rw [card_univ] at y
  rw [←smul_sub]
  rcases Int.units_eq_one_or (Equiv.Perm.sign σ) with t|t
  · simpa [t] using y
  rw [abs_sub_comm] at y
  simpa [t] using y

end
end EpsNets3D.Transversals.Stability
