module

public import EpsNetsAnalysis.Transversals.ShortWindows.Labels
public import EpsNetsAnalysis.Transversals.Occurrences.Groups
public import EpsNetsAnalysis.Transversals.TimeGrid.Batch

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}

open CurveOrder Shallow
variable {g t₀ : I → ℝ} {F : J → Finset I} {times : J → I → ℕ}
  {origin : J → ℝ} {B : J → Branch b} {X₀ Y₀ : I → ℝ} {P : I → Test d} {u : I} {c : J}


/-- 横向刻度可因查询而平移。每个标记必须处于该查询指定的频带。 -/
structure Placement (X : Finset I) (Y : Finset J) (S F : J → Finset I)
    (g X₀ Y₀ : I → ℝ) (origin : J → ℝ) (times : J → I → ℕ)
    (B : J → Branch b) (D : ℕ) : Prop where
  place : ∀ j ∈ Y,∀ x ∈ F j,x ∈ X ∧ times j x < D ∧ time (origin j) (g x) (times j x) ∧
    (B j).accepts (X₀ x) (Y₀ x)
  valid : ∀ j ∈ Y,∀ x ∈ X,origin j < g x →
    ((B j).accepts (X₀ x) (Y₀ x) → x ∈ S j) ∧
    ∀ y ∈ (B j).vert,Y₀ x ≤ y → Y₀ x ∈ (B j).vert

def Witness (F : Finset I) (f : I → ℕ) (D : ℕ) (w h : ℝ) (a b : ℕ) (A : Finset I) :=
  a ≤ b ∧ b < D ∧ A ⊆ F ∧ (∀ x ∈ A,a ≤ f x ∧ f x ≤ b) ∧
    w*((b:ℝ)-a+h) ≤ A.card

theorem witness {f : I → ℕ} (p : 0 < w) (q : 0 ≤ h)
    (u : ∀ x ∈ X,f x < D) (v : ¬TimeGrid.Sparse f X w h) :
    ∃ a b A,Witness X f D w h a b A := by
  unfold TimeGrid.Sparse at v
  push Not at v
  obtain ⟨A,e,a,b,l,t,y⟩ := v
  have z : 0 ≤ (b:ℝ)-a := sub_nonneg.mpr (Nat.cast_le.mpr l)
  have m : 0 < (A.card:ℝ) := lt_of_le_of_lt (by positivity) y
  obtain ⟨x,g⟩ := card_pos.mp (Nat.cast_pos.mp m)
  obtain ⟨j,r,s⟩ := exists_max_image A f ⟨x,g⟩
  refine ⟨a,f j,A,(t j r).1,u _ (e r),e,fun k d => ⟨(t k d).1,s k d⟩,?_⟩
  exact le_trans (mul_le_mul_of_nonneg_left
    (add_le_add_left (sub_le_sub_right (Nat.cast_le.mpr (t j r).2) _) _) p.le) y.le

end
end EpsNets3D.Transversals.ShortWindows
