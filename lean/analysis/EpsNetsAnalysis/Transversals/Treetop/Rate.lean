module

public import EpsNetsAnalysis.Transversals.Treetop.Threshold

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


def rate (n : ℕ) := √(log (log n)/(2*log n))

theorem Enough.next (h : Enough l k δ) :
    2*log ((k:ℝ)+1)+log l ≤ (1+δ)^2*(2*log k) := by
  have e : (1:ℝ) ≤ k := by exact_mod_cast (show 1 ≤ k by have := h.large;omega)
  have f := log_le_log (show 0 < (k:ℝ)+1 by positivity)
    (show (k:ℝ)+1 ≤ 2*k by linarith)
  rw [log_mul (by norm_num) (by positivity)] at f
  have p : 0 ≤ δ+δ^2 := by have := h.positive;positivity
  linarith only [h.cost,f,mul_nonneg p (log_natCast_nonneg k)]

theorem Enough.cap (h : Enough l k δ) (a : threshold l k ≤ n)
    (b : n < threshold l (k+1)) :
    2*log n ≤ ((1+δ)^2*k)^2 * log (log n) := by
  have y := below h.large h.lp h.ln a
  have d : 0 < k := by have := h.large;omega
  have e : 0 < n := d.trans_le ((threshold_pos d h.lp).trans a)
  have w := log_le_log (by positivity : (0:ℝ)<n)
    (by exact_mod_cast b.le : (n:ℝ) ≤ threshold l (k+1))
  have v := log_cap (k:=k+1) (by omega) h.lp
  rw [Nat.cast_add,Nat.cast_one] at v
  have u := log_le_log (by positivity) y
  rw [log_pow,Nat.cast_ofNat] at u
  have c := pow_le_pow_left₀ (show 0 ≤ (k:ℝ)+1 by positivity)
    (show (k:ℝ)+1 ≤ (1+δ)*k by linarith [h.second]) 2
  have t := h.next.trans (mul_le_mul_of_nonneg_left u (sq_nonneg _))
  have m := mul_le_mul c t (by
    linarith [log_nonneg (show 1 ≤ (k:ℝ)+1 by simp),log_natCast_nonneg l]) (sq_nonneg _)
  linarith only [w,v,m]

theorem Enough.rate (h : Enough l k δ) (a : threshold l k ≤ n)
    (b : n < threshold l (k+1)) :
    1 ≤ (1+δ)^2*k*Levels.rate n := by
  have e := h.positive
  have p : 0 < k := by have := h.large;omega
  have u : 0 < log n := (show (0:ℝ) < (k:ℝ)^2 by positivity).trans_le
    (below h.large h.lp h.ln a)
  have z : 0 < (1+δ)^2*k := by positivity
  rw [mul_comm,← div_le_iff₀ z,Levels.rate]
  apply Real.le_sqrt_of_sq_le
  rw [div_pow,one_pow,div_le_div_iff₀ (pow_pos z 2) (by positivity),one_mul,mul_comm (log _)]
  exact h.cap a b

theorem Enough.bound (h : Enough l k δ) (a : threshold l k ≤ n)
    (b : n < threshold l (k+1)) {s : ℕ}
    (t : k^2*l*s ≤ (l+1)*(k+1)*n) :
    (s:ℝ) ≤ (1+δ)^4*n*Levels.rate n := by
  have e := h.positive
  have p : 0 < k := by have := h.large;omega
  have v : 0 < l := h.lp
  have z : 0 < (k:ℝ)^2*l := by positivity
  have r : (k:ℝ)^2*l*s ≤ (l+1:ℝ)*(k+1:ℝ)*n := by exact_mod_cast t
  have x : (l+1:ℝ)*(k+1:ℝ)*n ≤ ((1+δ)*l)*((1+δ)*k)*n := by
    have e₁ : (l:ℝ)+1 ≤ (1+δ)*l := by linarith only [h.first]
    have e₂ : (k:ℝ)+1 ≤ (1+δ)*k := by linarith only [h.second]
    gcongr
  have g := le_mul_of_one_le_right (show 0 ≤ ((1+δ)*l)*((1+δ)*k)*(n:ℝ) by positivity) (h.rate a b)
  exact le_of_mul_le_mul_left ((r.trans x).trans (g.trans_eq (by ring))) z

theorem loss (e : 0 < ε) : ∃ δ : ℝ, 0 < δ ∧ (1+δ)^4 ≤ 1+ε := by
  have c : ContinuousAt (fun d : ℝ => (1+d)^4) 0 := by fun_prop
  have h : ∀ᶠ d in 𝓝[>] (0:ℝ), (1+d)^4 < 1+ε :=
    (c.eventually (gt_mem_nhds (by simpa using e))).filter_mono nhdsWithin_le_nhds
  have v : ∀ᶠ d in 𝓝[>] (0:ℝ), 0 < d := self_mem_nhdsWithin
  obtain ⟨d,h₁,h₂⟩ := (v.and h).exists
  exact ⟨d,h₁,h₂.le⟩

end Levels

end
end EpsNets3D.Transversals.Treetop
