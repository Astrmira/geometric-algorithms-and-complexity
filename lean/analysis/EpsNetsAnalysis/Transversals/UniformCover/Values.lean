module

public import EpsNetsAnalysis.Transversals.UniformCover.Construction

@[expose] public section

namespace EpsNets3D.Transversals.Uniform
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} {S T : Finset I} {k v r : ℕ} {g w : I → ℝ} {Y : I → I → ℝ}

variable [Fintype I] {n u x y p q : ℝ} {i : I}

theorem bounds_match (e : 2 ≤ u) (c : u < n) :
    u/crossing u ≤ 1 ∧ max (u*n/crossing u) ((n-1)/(u-1)) ≤ n ∧
      (n ≤ crossing u ↔ (n-1)/(u-1) ≤ u*n/crossing u) := by
  have d := cross_pos e
  have a : 0 < u-1 := by linarith
  rw [div_le_one d,max_le_iff,div_le_iff₀ d,div_le_iff₀ a,div_le_div_iff₀ a d]
  unfold crossing
  refine ⟨by nlinarith,⟨?_,by nlinarith⟩,by constructor <;> intro h <;> linarith⟩
  exact (mul_comm _ _).le.trans (mul_le_mul_of_nonneg_left (by nlinarith) (by linarith))

theorem sharp (e : 2 ≤ k) (c : k < Fintype.card I) :
    sa (Complete I k) = k*(Fintype.card I:ℝ)/crossing k ∧
    sdp (Complete I k) = max (k*(Fintype.card I:ℝ)/crossing k)
      (((Fintype.card I:ℝ)-1)/(k-1:ℝ)) := by
  let v := (Fintype.card I:ℝ)
  let z := max (k*v/crossing k) ((v-1)/(k-1:ℝ))
  have a : 2 ≤ (k:ℝ) := by exact_mod_cast e
  have b : (k:ℝ) < v := by unfold v;exact_mod_cast c
  have d : 0 < v := by linarith
  have h := bounds_match a b
  have t : z/v ≤ 1 := (div_le_one d).mpr h.2.1
  have l : (k:ℝ)/crossing k ≤ z/v := by
    rw [le_div_iff₀ d,div_mul_eq_mul_div];exact le_max_left ..
  have f : v*(z/v) = z := mul_div_cancel₀ _ d.ne'
  have g := variance_bound (p:=z/v) a (by rw [f];exact le_max_right ..) t
  apply values (basic_sa e l t) (iso_psd (construct a l t).upper g) _
    (basic_sa e (p:=(k:ℝ)/crossing k) le_rfl h.1) _
    (fun _ _ s => sa_lower e c s) (fun _ _ s u => max_le (sa_lower e c s) (sdp_lower e c s u))
  · rw [sum_const,card_univ,nsmul_eq_mul];exact f
  rw [sum_const,card_univ,nsmul_eq_mul,←mul_div_assoc,mul_comm]

theorem piecewise (e : 2 ≤ k) (c : k < Fintype.card I) :
    opt (Complete I k) = Fintype.card I-k+1 ∧
    lp (Complete I k) = (Fintype.card I:ℝ)/k ∧
    sa (Complete I k) = k*(Fintype.card I:ℝ)/crossing k ∧
    sdp (Complete I k) = if (Fintype.card I:ℝ) ≤ crossing k
      then k*(Fintype.card I:ℝ)/crossing k else ((Fintype.card I:ℝ)-1)/(k-1:ℝ) := by
  obtain ⟨t,g⟩ := sharp e c
  refine ⟨opt_complete (by omega) c.le,lp_complete (by omega) c.le,t,?_⟩
  rw [g]
  have k0 := (bounds_match (show (2:ℝ) ≤ k by exact_mod_cast e)
    (show (k:ℝ) < Fintype.card I by exact_mod_cast c)).2.2
  split
  next h => exact max_eq_left (k0.mp h)
  next h => exact max_eq_right (le_of_not_ge (mt k0.mpr h))

end
end EpsNets3D.Transversals.Uniform
