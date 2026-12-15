module

public import EpsNetsAnalysis.Transversals.Precision.CloneCost

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


theorem cap_cost {M : ℕ} (p : 0 < N) (w : 0 ≤ x)
    (h : (N:ℝ) ≤ 2*x*((N/M+1:ℕ):ℝ)) : min (N:ℝ) M ≤ 4*x := by
  have l : ((N/M+1:ℕ):ℝ)*M ≤ (N:ℝ)+M := by
    exact_mod_cast (show (N/M+1)*M ≤ N+M by
      rw [Nat.add_mul,one_mul]
      exact Nat.add_le_add_right (Nat.div_mul_le_self ..) _)
  have g := mul_le_mul_of_nonneg_left l (by positivity : 0 ≤ 2*x)
  have a := mul_le_mul_of_nonneg_right h (Nat.cast_nonneg (α:=ℝ) M)
  rcases le_total (N:ℝ) M with y|y
  · rw [min_eq_left y]
    apply le_of_mul_le_mul_right _ (lt_of_lt_of_le (by positivity) y)
    linarith only [a,g,mul_le_mul_of_nonneg_left y w]
  rw [min_eq_right y]
  apply le_of_mul_le_mul_right _ (Nat.cast_pos.mpr p : 0 < (N:ℝ))
  linarith only [a,g,mul_le_mul_of_nonneg_left y w]

theorem full_cost (a : 1 ≤ d) (p : 0 < t) (w : (q:ℝ)*2^d ≤ t) :
    q*((2:ℝ)^(d-1)*(1/t*N)) ≤ N/2 := by
  have h : 2*(2:ℝ)^(d-1) = 2^d := by conv_rhs => rw [show d=d-1+1 by omega,pow_succ']
  rw [←h] at w
  field_simp
  linarith only [mul_le_mul_of_nonneg_right w (Nat.cast_nonneg (α:=ℝ) N)]

theorem cap_scale (_a : 1 ≤ t) (p : 0 < N) (w : 1 ≤ b) :
    scale N b t = scale N b (min t N) := by
  rcases le_total t N with l|l
  · rw [min_eq_left l]
  rw [min_eq_right l]
  have h (s : ℝ) (r : (N:ℝ) ≤ s) : scale N b s = N := by
    have u : 1 ≤ (N:ℝ) := by exact_mod_cast p
    exact min_eq_left (r.trans (le_mul_of_one_le_right (by linarith)
      (le_add_of_nonneg_right (log_nonneg (le_min (u.trans r) (by exact_mod_cast w))))))
  rw [h t l,h _ le_rfl]

theorem scale_cost (a : 1 ≤ d) (p : 0 ≤ s) (h : 1+log (min s b) ≤ 32*(d+3:ℝ))
    (u : s ≤ 2*q*(2:ℝ)^d) :
    scale N b s ≤ 256*min (N:ℝ) (↑(q*(labels d).card:ℕ)) := by
  have v : 4*((labels d).card:ℝ) = (d+3:ℝ)*2^d := by exact_mod_cast labels_card a
  unfold scale
  rw [mul_min_of_nonneg _ _ (by norm_num : (0:ℝ) ≤ 256)]
  apply le_min
  · exact (min_le_left ..).trans (by linarith only [Nat.cast_nonneg (α:=ℝ) N])
  rw [Nat.cast_mul]
  refine (min_le_right ..).trans ?_
  linarith only [mul_le_mul_of_nonneg_left h p,
    mul_le_mul_of_nonneg_right u (by positivity : 0 ≤ (d+3:ℝ)),
    congrArg (fun y => (q:ℝ)*y) v]

end
end EpsNets3D.Transversals.Precision
