module

public import EpsNetsAnalysis.Transversals.Shell.Axis

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}


def score (b : ℕ) (x y a : ℝ) := step (height b x)*(y-a)

def target (b : ℕ) (ξ : ℤ) := step (ξ-b)

theorem scaled (b : ℕ) (ξ : ℤ) (x : ℝ) :
    step (height b x)*size b ξ x=target b ξ := by
  rw [size,←add,target,index,show height b x+(ξ-height b x-b)=ξ-b by omega]

theorem size_pos (b : ℕ) (ξ : ℤ) (x : ℝ) : 0 < size b ξ x := positive _

theorem decreasing (b : ℕ) (ξ : ℤ) : Antitone (size b ξ) :=
  fun _ _ u => moves (sub_le_sub_right (sub_le_sub_left (base b u) _) _)

theorem small_score (h : 16*(y-a) ≤ size b ξ x) (u : 16*|a-z| ≤ size b ξ x) :
    8*score b x y z ≤ target b ξ := by
  have p := (le_abs_self (a-z)).trans (by linarith only [u] : |a-z| ≤ size b ξ x/16)
  rw [score,mul_left_comm,←scaled b ξ x]
  exact mul_le_mul_of_nonneg_left (by linarith only [h,p]) (positive _).le

theorem safe (h : 8*score b x y z ≤ target b ξ) (u : 16*|a-z| ≤ size b ξ x) :
    y-a ≤ size b ξ x := by
  rw [score,mul_left_comm,←scaled b ξ x] at h
  have q := (mul_le_mul_iff_right₀ (positive _)).mp h
  linarith only [q,u,neg_le_abs (a-z),size_pos b ξ x]

theorem close_by (p : 0 < b) (r : ι ≤ index b ξ t) (u : Wide t i x)
    (e : label σ (deep b ι i) a=label σ (deep b ι i) z) :
    16*|a-z| ≤ size b ξ x :=
  le_trans (mul_le_mul_of_nonneg_left (distance e).le (by norm_num)) (fine p u r)

theorem floor_gap (p : 0 < b) (r : ι ≤ index b ξ t) (u : Wide t i x)
    (s : a < y) (e : label σ (deep b ι i) a=label σ (deep b ι i) y) :
    y-a ≤ size b ξ x := by
  linarith only [close_by p r u e,neg_le_abs (a-y),sub_pos.mpr s]

end
end EpsNets3D.Transversals.Shell
