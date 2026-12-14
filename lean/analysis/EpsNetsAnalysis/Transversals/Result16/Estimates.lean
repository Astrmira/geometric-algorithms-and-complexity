module

public import EpsNetsAnalysis.Transversals.Result16.Joint
public import EpsNetsAnalysis.Transversals.Oct16.Tilt

@[expose] public section

namespace EpsNets3D.Transversals.Navigation16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Fusion16 Filter Topology Polar16

variable {V : Type} {d N k n : ℕ} {w a x y z δ T : ℝ}


/-- 取任意点数的单源上确界。 -/
def worst (d : ℕ) (w : ℝ) := sSup (Navigation16.free (fun N => sourceValues d N w))

def binaryRate (d : ℕ) (w : ℝ) := d * (log w / log 2) / 16

theorem log_floor : (1:ℝ)/2 ≤ log 2 := by linarith [log_two_gt_d9]

theorem correction (p : 4 ≤ d) :
    factor d (kappa d) ≤ leading d (kappa d) + 336*d*log (2*d) := by
  have r : 4 ≤ (d:ℝ) := by exact_mod_cast p
  have e := axes d
  have u : 0 < (kappa d:ℝ) := by linarith
  have g : 0 < log (4*kappa d) := log_pos (by linarith)
  have h : log (4*kappa d) ≤ (2*(d:ℝ))^2 := by
    rw [log_mul (by norm_num) u.ne']
    have b := exponential_cap (show 0 < d by omega)
    have v := mul_le_mul_of_nonneg_left (log_le_sub_one_of_pos (by norm_num : (0:ℝ)<3))
      (Nat.cast_nonneg (α:=ℝ) d)
    nlinarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ) < 4)]
  have l := log_le_log g h
  rw [log_pow,Nat.cast_ofNat] at l
  have a := log_floor.trans (log_le_log zero_lt_two (by linarith : (2:ℝ) ≤ 2*d))
  unfold factor leading
  linarith only [r,mul_le_mul_of_nonneg_left a (Nat.cast_nonneg (α:=ℝ) d),
    mul_le_mul_of_nonneg_left l (Nat.cast_nonneg (α:=ℝ) d)]

theorem explicit_upper (p : 4 ≤ d) :
    worst d (kappa d) ≤ leading d (kappa d) + 336*d*log (2*d) := by
  apply le_trans _ (correction p)
  have q := collinear (d:=d) (N:=2) (by omega) le_rfl
  obtain ⟨a,b,_⟩ := localWitness q
  apply csSup_le (show (Navigation16.free (fun N => sourceValues d N (kappa d))).Nonempty
    from ⟨a,2,le_rfl,b⟩)
  rintro _ ⟨N,c,P,v,i,w,rfl⟩
  let _ : Nontrivial (Fin N) := Fintype.one_lt_card_iff_nontrivial.mp
    (by rw [Fintype.card_fin];exact c)
  let _ := dest_nonempty v
  exact (single p (shifted i v)).trans (factor_mono d (shifted i v).solvable.one w)

theorem binary_bound (p : 1 ≤ x) :
    binaryRate d x ≤ (1-1/4)*leading d x := by
  have s : 0 < log 2 := by linarith [log_floor]
  have r := log_nonneg p
  have h : log x/log 2 ≤ 2*log x :=
    (div_le_iff₀ s).mpr (by nlinarith [log_floor])
  unfold binaryRate leading
  linarith only [mul_le_mul_of_nonneg_left h (Nat.cast_nonneg (α:=ℝ) d),
    mul_nonneg (Nat.cast_nonneg (α:=ℝ) d) r]

theorem binary_size (p : 1 ≤ N) :
    log N / log 2 / 8 ≤ (1-1/4)*log N := by
  have s : 0 < log 2 := by linarith [log_floor]
  have r := log_nonneg (show (1:ℝ) ≤ N by exact_mod_cast p)
  have h : log N/log 2 ≤ 2*log N :=
    (div_le_iff₀ s).mpr (by nlinarith [log_floor])
  linarith

end
end EpsNets3D.Transversals.Navigation16
