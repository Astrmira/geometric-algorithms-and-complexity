module

public import Mathlib.Analysis.InnerProductSpace.Symmetric
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.FieldSimp
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.Abel
public import Mathlib.Data.Finset.Max

@[expose] public section

namespace EpsNets3D.Transversals.Darboux
noncomputable section
open scoped Classical
open Finset

variable {H : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
    {A : H →ₗ[ℝ] H} {x z v b : H} {d δ h γ D : ℝ}

variable {P : Finset H} {r : ℝ}

def Slab (P : Finset H) (r : ℝ) : Prop :=
  ∃ u : H, ∃ t : ℝ, 0 < ‖u‖ ∧ ∀ x ∈ P, |inner ℝ u x + t| ≤ r*‖u‖

-- 同一个投影同时保留所有有保证间隔的查询。
theorem project (ha : Slab P r) (hr : r < γ) :
    ∃ u : H, ∃ t : ℝ, ∃ f : H → H, 0 < ‖u‖ ∧
    ∀ x ∈ P, inner ℝ u (f x) + t = 0 ∧ ‖f x-x‖ ≤ r ∧
      ∀ a : H, ‖a‖ ≤ 1 → ∀ s : ℝ, γ ≤ |inner ℝ a x+s| →
        (inner ℝ a (f x)+s < 0 ↔ inner ℝ a x+s < 0) := by
  obtain ⟨u,t,hu,he⟩ := ha
  let f (x : H) := x - ((inner ℝ u x+t)/‖u‖^2) • u
  refine ⟨u,t,f,hu,?_⟩
  intro x hx
  have hb : ‖f x-x‖ ≤ r := by
    rw [show f x - x = - (((inner ℝ u x+t)/‖u‖^2) • u) by unfold f; abel,
      norm_neg,norm_smul,Real.norm_eq_abs,abs_div,abs_of_pos (sq_pos_of_pos hu)]
    calc
      _ = |inner ℝ u x+t| / ‖u‖ := by field_simp
      _ ≤ _ := (div_le_iff₀ hu).mpr (he x hx)
  refine ⟨?_,hb,?_⟩
  · unfold f
    rw [inner_sub_right,real_inner_smul_right,real_inner_self_eq_norm_sq]
    field_simp
    ring
  intro a ha s hs
  have hc : |inner ℝ a (f x-x)| ≤ r := (abs_real_inner_le_norm a (f x-x)).trans
    ((mul_le_mul_of_nonneg_right ha (norm_nonneg _)).trans (by rw [one_mul]; exact hb))
  rw [inner_sub_right] at hc
  rcases le_abs.mp hs with h|h <;> constructor <;> intro <;> linarith [abs_le.mp hc]

omit [InnerProductSpace ℝ H] in
theorem farthest (hp : P.Nonempty) :
    ∃ v ∈ P, ∃ z ∈ P, ∀ x ∈ P, ‖x-z‖ ≤ ‖v-z‖ := by
  obtain ⟨v,hv⟩ := hp
  obtain ⟨w,hw,e⟩ := exists_max_image P (fun x => ‖x-v‖) ⟨v,hv⟩
  exact ⟨w,hw,v,hv,e⟩

theorem narrow (hz : ‖z‖ = 1) (hp : ∀ x ∈ P, ‖x‖ = 1) (ha : ∀ x ∈ P, ‖x-z‖ ≤ D)
    (hd : D^2 ≤ γ/4) : Slab P (γ/8) := by
  refine ⟨z,-1,by simp [hz],?_⟩
  intro x hx
  have hu := pow_le_pow_left₀ (norm_nonneg _) (ha x hx) 2
  rw [norm_sub_sq_real, hp x hx, hz] at hu
  have hi := abs_real_inner_le_norm x z
  rw [hp x hx,hz] at hi
  rw [hz,real_inner_comm x z]
  exact abs_le.mpr (by constructor <;> linarith [le_abs_self (inner ℝ x z)])

omit [InnerProductSpace ℝ H] in
theorem dimensionless (hγ : 0 < γ) (hc : γ ≤ 1) (hd : γ/4 < ‖x-z‖^2) :
    γ/2 ≤ ‖x-z‖ := by
  nlinarith [norm_nonneg (x-z),mul_le_mul_of_nonneg_left hc hγ.le]

end
end EpsNets3D.Transversals.Darboux
