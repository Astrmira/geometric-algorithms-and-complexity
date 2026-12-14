module

public import EpsNetsAnalysis.Transversals.GridLift.Distance
public import EpsNetsAnalysis.Transversals.GridLift.Coordinates

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


abbrev Site (n : ℕ) := Option (Fin n)

def radialVal (P : Fin n → ℤ × ℤ) (B : ℕ) (i : Fin n) : ℤ :=
  sq (move P B i) (0,0)+(height n B-1)^2

def key (P : Fin n → ℤ × ℤ) (B : ℕ) : Site n → Site n → ℤ
  | none,none => 0
  | some i,none => radialVal P B i
  | none,some j => radialVal P B j
  | some i,some j => height n B * sq (move P B i) (move P B j)

def hyp (P : Fin n → ℤ × ℤ) (B : ℕ) := Code.distance (code P B)

variable {u v w z : Site n}

theorem eval_key (P : Fin n → ℤ × ℤ) (B : ℕ) (u v : Site n) :
    (key P B u v : ℝ) = (height n B:ℝ) * (2 * (Code.score (code P B) u v - 1)) := by
  have p : 0 < height n B := zero_lt_one.trans (height_pos n B)
  have q : (height n B:ℝ) ≠ 0 := by exact_mod_cast p.ne'
  cases u <;> cases v
  · rw [Code.score,(Code.on_surface (correct P B none)).refl,key]
    norm_num
  · rw [Code.score,code,code,phi_form _ _ p one_pos,key,radialVal]
    simp only [Lattice.sq]
    push_cast
    field_simp
    ring
  · rw [Code.score,code,code,phi_form _ _ one_pos p,key,radialVal]
    push_cast
    field_simp
    ring
  · rw [Code.score,code,code,phi_form _ _ one_pos one_pos,key]
    simp

theorem test_lt :
    hyp P B u v < hyp P B w z ↔ key P B u v < key P B w z := by
  have p : 0 < (height n B:ℝ) := by exact_mod_cast (zero_lt_one.trans (height_pos n B))
  rw [hyp,Code.distance_lt (correct P B),← Int.cast_lt (R:=ℝ),eval_key,eval_key,
    mul_lt_mul_iff_right₀ p,mul_lt_mul_iff_right₀ (by norm_num : (0:ℝ) < 2)]
  constructor <;> intro g <;> linarith only [g]

theorem test_eq :
    hyp P B u v = hyp P B w z ↔ key P B u v = key P B w z := by
  simp only [le_antisymm_iff,← not_lt,test_lt]

theorem key_middle (a : Box P B) (i : Fin n) :
    height n B * (5*scale n B^2) < radialVal P B i ∧
      radialVal P B i < height n B * (7*scale n B^2) := by
  have h := radial a i
  have t := nonneg_sq (move P B i) (0,0)
  unfold radialVal height
  unfold height at h
  constructor <;> linarith only [h,t,sq_nonneg (scale n B),sq_nonneg (scale n B^2)]

theorem gap (a : Box P B) (i j k : Fin n) :
    (sq (P i) (P j) ≤ 1 ∧ key P B (some i) (some j) < radialVal P B k) ∨
    (¬sq (P i) (P j) ≤ 1 ∧ radialVal P B k < key P B (some i) (some j)) := by
  have b : 0 < height n B := zero_lt_one.trans (height_pos n B)
  rcases le_or_gt (sq (P i) (P j)) 1 with g|g
  · exact .inl ⟨g,(mul_lt_mul_of_pos_left (adjacent a g) b).trans (key_middle a k).1⟩
  · exact .inr ⟨g.not_ge,(key_middle a k).2.trans
      (mul_lt_mul_of_pos_left (distant a g.not_ge) b)⟩

theorem target (a : Box P B) (i j : Fin n) :
    hyp P B (some i) (some j) < hyp P B none (some j) ↔ sq (P i) (P j) ≤ 1 := by
  rw [test_lt]
  change key P B (some i) (some j) < radialVal P B j ↔ _
  rcases gap a i j j with ⟨h,g⟩|⟨h,g⟩
  · exact iff_of_true g h
  exact iff_of_false g.not_gt h

end
end EpsNets3D.Transversals.GridLift
