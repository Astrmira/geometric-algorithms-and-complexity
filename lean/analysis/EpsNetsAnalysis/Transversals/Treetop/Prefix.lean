module

public import EpsNetsAnalysis.Transversals.Treetop.Leading

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend

variable {T S : ℝ} {i j k : Jet}


theorem sameX (H : Gauge) (T u : ℝ) (i j : Jet) :
    (child H T u j).x - (child H T u i).x = σ H*(j.x-i.x) := by
  simp only [child]
  ring

theorem sameY (H : Gauge) (T u : ℝ) (i j : Jet) :
    cy (child H T u i) (child H T u j) = cy i j := by
  have s : σ H ≠ 0 := (pow_pos H.dp 2).ne'
  unfold cy bow
  rw [sameX]
  simp only [child]
  rw [show (f u+σ H*j.x*df u)/T+σ H^2*j.y-((f u+σ H*i.x*df u)/T+σ H^2*i.y)-
      σ H*(j.x-i.x)*(df u/T+σ H*i.v) = σ H^2*(j.y-i.y-(j.x-i.x)*i.v) by ring,
    mul_pow,mul_div_mul_left _ _ (pow_ne_zero _ s)]

theorem sameZ (H : Gauge) (T u : ℝ) (i j : Jet) :
    cz (child H T u i) (child H T u j) = cz i j := by
  have s : σ H ≠ 0 := (pow_pos H.dp 2).ne'
  unfold cz bow
  rw [sameX]
  simp only [child]
  rw [show (g u+σ H*j.x*dg u)/T^2+σ H^2*j.z-((g u+σ H*i.x*dg u)/T^2+σ H^2*i.z)-
      σ H*(j.x-i.x)*(dg u/T^2+σ H*i.w) = σ H^2*(j.z-i.z-(j.x-i.x)*i.w) by ring,
    mul_pow,mul_div_mul_left _ _ (pow_ne_zero _ s)]

def enc (H : Gauge) {m : ℕ} (d : Fin m) := 1+d.val*H.lo 40

theorem encoded {m : ℕ} (h : (m:ℝ) ≤ H.r) (d : Fin m) : Digit H (enc H d) := by
  have p := mul_nonneg (Nat.cast_nonneg (α:=ℝ) d.val) (H.lp 40).le
  have t : (d.val:ℝ) ≤ H.r :=
    (show (d.val:ℝ) ≤ m by exact_mod_cast d.isLt.le).trans h
  unfold enc
  refine ⟨by linarith only [p],?_⟩
  rw [add_sub_cancel_left,abs_of_nonneg p,mul_comm]
  exact (mul_le_mul_of_nonneg_left t (H.lp _).le).trans_eq (H.spread 39)

theorem apart {m : ℕ} {a b : Fin m} (h : a ≠ b) (H : Gauge) :
    H.Low (enc H b - enc H a) 40 := by
  have e : 1 ≤ |(b.val:ℝ)-a.val| := by
    rcases lt_or_gt_of_ne h with l|l
    · have : (a.val:ℝ)+1 ≤ b.val := by exact_mod_cast (show a.val+1 ≤ b.val from l)
      exact (by linarith : 1 ≤ (b.val:ℝ)-a.val).trans (le_abs_self _)
    have : (b.val:ℝ)+1 ≤ a.val := by exact_mod_cast (show b.val+1 ≤ a.val from l)
    exact (by linarith : 1 ≤ -((b.val:ℝ)-a.val)).trans (neg_le_abs _)
  rw [Low,enc,enc,add_sub_add_left_eq_sub,← sub_mul,abs_mul,abs_of_pos (H.lp _)]
  exact le_mul_of_one_le_left (H.lp _).le e

end Bend

end
end EpsNets3D.Transversals.Treetop
