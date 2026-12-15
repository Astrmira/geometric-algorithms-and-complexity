module

public import EpsNetsAnalysis.Transversals.Budget16.Lower

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

open Polar16

theorem scale_floor (a : 0 < d) (b : 2 ≤ w) : 1/2 ≤ scale d w := by
  have y : 1 ≤ (d:ℝ) := by exact_mod_cast a
  exact (scale_low a b).trans (le_mul_of_one_le_left
    (le_trans (by norm_num) (scale_low a b)) y)

theorem estimate (a : 0 < d) (b : 2 ≤ w) :
    factor d (min (kappa d) w) ≤ 500*scale d w := by
  let t := min (kappa d) w
  let m := min (d:ℝ) (log w)
  have j : (1:ℝ) ≤ d := by exact_mod_cast a
  have r : 1 ≤ t := le_min (j.trans (axes _)) (by linarith)
  have c := zero_lt_one.trans_le r
  have s : 1/2 ≤ m := scale_low a b
  have u : log t ≤ 2*m := by
    unfold m
    rw [mul_min_of_nonneg _ _ (by norm_num : (0:ℝ)≤2)]
    apply le_min
    · have v := (exponential_cap a).trans (mul_le_mul_of_nonneg_left
        (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3)) (Nat.cast_nonneg _))
      exact (log_le_log c (show t ≤ kappa d from min_le_left ..)).trans (by linarith)
    have y := log_le_log c (show t ≤ w from min_le_right ..)
    linarith [log_nonneg r]
  have y : log 4 ≤ 2 := by
    rw [show (4:ℝ)=2^2 by norm_num,log_pow]
    norm_num
    linarith [log_two_lt_d9]
  have l : 1+log (log (4*t)) ≤ 6*m := by
    have v := log_le_sub_one_of_pos (log_pos (by linarith : 1 < 4*t))
    rw [log_mul (by norm_num) c.ne'] at v
    rw [log_mul (by norm_num) c.ne']
    linarith only [s,v,y,u]
  have f : 1/2 ≤ (d:ℝ)*m := scale_floor a b
  change (d:ℝ)/2*log t+80*d*(1+log (log (4*t)))+8 ≤ 500*((d:ℝ)*m)
  linarith only [mul_le_mul_of_nonneg_left u (Nat.cast_nonneg (α:=ℝ) d),
    mul_le_mul_of_nonneg_left l (Nat.cast_nonneg (α:=ℝ) d),f]

theorem upper (a : 0 < d) (b : 2 ≤ w) : worst d w ≤ 500*scale d w := by
  obtain ⟨x,h,_⟩ := small a b
  refine csSup_le ⟨x,h⟩ ?_
  rintro _ ⟨n,m,P,v,i,z,rfl⟩
  let _ : Nontrivial (Fin n) := Fintype.one_lt_card_iff_nontrivial.mp (by rwa [Fintype.card_fin])
  let _ := dest_nonempty v
  by_cases p : 4 ≤ d
  · have u := shifted i v
    exact (single p u).trans ((factor_mono d u.solvable.one
      (le_min (single_le u) z)).trans (estimate a b))
  apply (shifted i v).gap_le.trans
  have q := (volume_kappa d).trans (pow_le_pow_right₀ (by norm_num) (show d ≤ 3 by omega))
  unfold kappa at q
  linarith only [q,scale_floor a b]

/-- 对所有正维数和每个至少为二的实数预算同时给出双边界。 -/
theorem order (a : 0 < d) (b : 2 ≤ w) :
    scale d w / 20000 ≤ worst d w ∧ worst d w ≤ 500*scale d w :=
  ⟨lower a b,upper a b⟩

end
end EpsNets3D.Transversals.Budget16
