module

public import EpsNetsAnalysis.Transversals.Treetop.Finite
public import Mathlib.Analysis.SpecialFunctions.Log.Basic
public import Mathlib.Analysis.Real.Sqrt

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}

open Real Filter Topology

variable {l K : ℕ} {δ ε : ℝ}


theorem threshold_log (h : 1 ≤ k) (p : 1 ≤ l) :
    log (threshold l k : ℝ) =
      2*log k + (ht k:ℝ)*(2*log k+log l) := by
  have a : (0:ℝ) < k := by exact_mod_cast h
  have b : (0:ℝ) < l := by exact_mod_cast p
  unfold threshold block
  push_cast
  rw [log_mul a.ne' (by positivity),log_mul (by positivity) a.ne',log_pow,
    log_mul (by positivity) b.ne',log_pow]
  push_cast
  ring

theorem hreal (k : ℕ) : 2*(ht k:ℝ)+k = (k:ℝ)^2 := by
  rw [pow_two]
  exact_mod_cast hist k

theorem below (h : 4 ≤ k) (p : 1 ≤ l) (m : 2 ≤ log k) (a : threshold l k ≤ n) :
    (k:ℝ)^2 ≤ log n := by
  have e : 1 ≤ k := by omega
  have f : (4:ℝ) ≤ k := by exact_mod_cast h
  have w := log_le_log (by exact_mod_cast (show 0 < threshold l k from
    lt_of_lt_of_le (by omega) (threshold_pos e p)) : (0:ℝ) < threshold l k)
    (by exact_mod_cast a : (threshold l k:ℝ) ≤ n)
  rw [threshold_log e p] at w
  have r := mul_le_mul_of_nonneg_left
    (show 4 ≤ 2*log k+log l by linarith [log_natCast_nonneg l]) (Nat.cast_nonneg (α:=ℝ) (ht k))
  nlinarith only [m,r,hreal k,f,w]

theorem log_cap (h : 2 ≤ k) (p : 1 ≤ l) :
    2*log (threshold l k : ℝ) ≤ (k:ℝ)^2 * (2*log k+log l) := by
  rw [threshold_log (by omega) p,← hreal]
  have y : (2:ℝ) ≤ k := by exact_mod_cast h
  have u := log_natCast_nonneg l
  have t := log_natCast_nonneg k
  have z := mul_le_mul_of_nonneg_right y (show 0 ≤ 2*log k+log l by linarith)
  linarith only [u,z]

structure Enough (l k : ℕ) (δ : ℝ) : Prop where
  positive : 0 < δ
  lp : 1 ≤ l
  large : 4 ≤ k
  first : 1 ≤ δ*l
  second : 1 ≤ δ*k
  ln : 2 ≤ log k
  cost : 2*log 2+log l ≤ 2*δ*log k

theorem Enough.up (h : Enough l k δ) (e : k ≤ K) : Enough l K δ := by
  have r : (k:ℝ) ≤ K := by exact_mod_cast e
  have s := log_le_log (by have := h.large;positivity : (0:ℝ) < k) r
  exact ⟨h.positive,h.lp,h.large.trans e,h.first,
    h.second.trans (mul_le_mul_of_nonneg_left r h.positive.le),h.ln.trans s,
    h.cost.trans (mul_le_mul_of_nonneg_left s (by have := h.positive;positivity))⟩

theorem enough (e : 0 < δ) : ∃ l k, Enough l k δ := by
  obtain ⟨l,a⟩ := exists_nat_ge (max (1:ℝ) (1/δ))
  obtain ⟨l₁,l₂⟩ := max_le_iff.mp a
  let r := max (2:ℝ) ((2*log 2+log l)/(2*δ))
  obtain ⟨k,b⟩ := exists_nat_ge (max (max (4:ℝ) (1/δ)) (exp r))
  obtain ⟨c,g⟩ := max_le_iff.mp b
  obtain ⟨k₁,k₂⟩ := max_le_iff.mp c
  have d := log_le_log (exp_pos _) g
  rw [log_exp] at d
  obtain ⟨d₁,d₂⟩ := max_le_iff.mp d
  refine ⟨l,k,e,by exact_mod_cast l₁,by exact_mod_cast k₁,?_,?_,d₁,?_⟩
  · rwa [mul_comm,← div_le_iff₀ e]
  · rwa [mul_comm,← div_le_iff₀ e]
  rw [mul_comm (2*δ),← div_le_iff₀ (by positivity)]
  exact d₂

end Levels

end
end EpsNets3D.Transversals.Treetop
