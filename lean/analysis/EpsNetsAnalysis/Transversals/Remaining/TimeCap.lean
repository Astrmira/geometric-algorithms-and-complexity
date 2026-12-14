module

public import EpsNetsAnalysis.Transversals.Remaining.Descent

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset Real
open scoped Classical
noncomputable section

def coefficient : ℝ := 640 + rounds/eta + 2*(rounds:ℝ)^2

theorem big : 640 ≤ coefficient := by
  unfold coefficient
  linarith [div_nonneg (Nat.cast_nonneg rounds) success.le,sq_nonneg (rounds:ℝ)]

theorem positive : 0 < coefficient := lt_of_lt_of_le (by norm_num) big

variable {R s : ℝ}

def steps (R s : ℝ) := ⌈R*(rounds/eta)*log s⌉₊

theorem diminish (rr : 1 ≤ R) (ss : 1 ≤ s) :
    exp (-(steps R s:ℝ)*rate R) ≤ 1/s := by
  have e := success
  have m : 0 < (rounds:ℝ) := by exact_mod_cast enough
  have rp : 0 < R := by linarith
  have sp : 0 < s := by linarith
  have l : 0 < rate R := by unfold rate; positivity
  have a : log s ≤ (steps R s:ℝ)*rate R := by
    calc
      _ = (R*(rounds/eta)*log s)*rate R := by unfold rate; field_simp
      _ ≤ _ := mul_le_mul_of_nonneg_right (Nat.le_ceil _) l.le
  rw [one_div,← show exp (-log s) = s⁻¹ by rw [exp_neg,exp_log sp],Real.exp_le_exp]
  linarith

theorem expense (rr : 1 ≤ R) (ss : 1 ≤ s) :
    (steps R s : ℝ) + rounds * (2*R*rounds) ≤ coefficient * (R*(1+log s)) := by
  have e := success
  have rp : 0 < R := by linarith
  have nl := log_nonneg ss
  have l : 0 ≤ R*(rounds/eta)*log s := by positivity
  have t := Nat.ceil_lt_add_one l
  unfold coefficient
  unfold steps
  have u : 0 ≤ R*(rounds/eta) := by positivity
  have v : 0 ≤ R*log s := by positivity
  have w := mul_nonneg v (sq_nonneg (rounds:ℝ))
  linarith only [t,rr,u,v,w]

theorem round_net {I J : Type} [Fintype I] [Fintype J] (C : J → Block I)
    (rr : 1 ≤ R) (ss : 1 ≤ s) (n : 0 < Fintype.card I) (large : Heavy C R)
    (few : (Fintype.card J:ℝ) ≤ 2*s*R) :
    ∃ U : Finset I, (U.card:ℝ) ≤ coefficient * (R*(1+log s)) ∧
      ∀ j, ∀ T ∈ (C j).family, ∃ i ∈ U, i ∈ T := by
  obtain ⟨S,h,g⟩ := iterate C n large (steps R s)
  have sp : 0 < s := by linarith
  have sm : total C S ≤ 2*R*rounds := by
    apply g.trans
    calc
      _ ≤ (1/s)*(2*s*R*rounds) :=
        mul_le_mul (diminish rr ss) (mul_le_mul_of_nonneg_right few (Nat.cast_nonneg _))
          (by positivity) (by positivity)
      _ = _ := by field_simp
  obtain ⟨U,l,p⟩ := patch_all C S
  exact ⟨U,l.trans ((add_le_add (Nat.cast_le.mpr h)
    (mul_le_mul_of_nonneg_left sm (Nat.cast_nonneg _))).trans (expense rr ss)),p⟩

end
end EpsNets3D.Transversals.Ratios
