module

public import EpsNetsAnalysis.Transversals.Proof19.GridDot

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Grid
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {A B D I J : Type} [Fintype A] [Fintype B] [Fintype D]
  [Fintype I] [Fintype J] {L k h : ℕ} {R : I → J → Prop} {T : ℤ}

def Small (x : Vec D) (T : ℤ) := ∀ i, |x i| ≤ T

omit [Fintype A] [Fintype B] in
theorem Small.joined {x : Vec A} {y : Vec B} (a : Small x T) (b : Small y T) :
    Small (join x y) T := by rintro (i|j);exact a i;exact b j

omit [Fintype D] in
theorem Small.mono {x : Vec D} (h : Small x T) {U : ℤ} (g : T ≤ U) : Small x U :=
  fun i => (h i).trans g

omit [Fintype D] in
theorem Small.scaled {x : Vec D} (h : Small x T) {a : ℤ} (v : 0 ≤ a) :
    Small (scale a x) (a*T) := by
  intro i
  rw [scale,abs_mul,abs_of_nonneg v]
  exact mul_le_mul_of_nonneg_left (h i) v

theorem dot_bound {x y : Vec D} (a : Small x T) (b : Small y T)
    (h : (Fintype.card D : ℤ) ≤ T) : |dot x y| ≤ T^3 := by
  have v : 0 ≤ T := le_trans (by simp) h
  apply le_trans (abs_sum_le_sum_abs _ _)
  apply le_trans (sum_le_card_nsmul _ _ (T*T) (fun i _ => ?_))
  · rw [card_univ,nsmul_eq_mul,pow_succ,sq,mul_assoc]
    exact mul_le_mul_of_nonneg_right h (mul_self_nonneg _)
  rw [abs_mul]
  exact mul_le_mul (a i) (b i) (abs_nonneg _) v

structure Frame (R : I → J → Prop) (D : Type) [Fintype D] (T : ℤ) where
  left : I → Vec D
  right : J → Vec D
  left_le : ∀ i, Small (left i) T
  right_le : ∀ j, Small (right j) T
  sign : ∀ i j, R i j ↔ 0 < dot (left i) (right j)

end
end EpsNets3D.Transversals.Hard.Grid
