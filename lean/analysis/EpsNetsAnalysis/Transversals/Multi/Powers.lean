module

public import EpsNetsAnalysis.Transversals.Multi.Separation

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}

open Filter Topology
variable {a b C δ : ℝ}


open Precision

def bitsAt (C : ℝ) (N : ℕ) : ℕ := ⌊(N:ℝ)^C⌋₊
def gain (b C : ℝ) := min (1-b) (C/2)

theorem gain_pos (v : b < 1) (c : 0 < C) : 0 < gain b C :=
  lt_min (by linarith) (by linarith)

theorem capacity (e : 1 ≤ log N) (p : 0 < N) :
    (↑(16777216*(Nat.log 2 N+1)):ℝ) ≤ 50331648*log N := by
  have r : (2:ℝ)^(Nat.log 2 N) ≤ N := by exact_mod_cast Nat.pow_log_le_self 2 p.ne'
  have h := log_le_log (by positivity) r
  rw [log_pow] at h
  push_cast
  nlinarith [log_two_gt_d9,Nat.cast_nonneg (α:=ℝ) (Nat.log 2 N)]

theorem budget (c : 0 < C) :
    ∀ᶠ N : ℕ in atTop, logarithmic N (bitsAt C N) ∧ C/2*log N ≤ log (bitsAt C N) := by
  filter_upwards [eventually_gt_atTop 0,Switch.large_log.eventually (eventually_ge_atTop 1),
    (tendsto_log_atTop.comp Switch.large_log).eventually (eventually_ge_atTop 1),
    Switch.overhead (log 50331648) c,
    Switch.large_log.eventually (eventually_ge_atTop (log 2/(C/2)))] with N p u v w y
  change 1 ≤ log (log N) at v
  have s : 0 < log N := by linarith
  have m : 50331648*log N ≤ (N:ℝ)^C := by
    rw [←log_le_log_iff (by positivity) (by positivity),log_mul (by norm_num) s.ne',
      log_rpow (by positivity)]
    linarith
  have g : logarithmic N (bitsAt C N) := Nat.le_floor ((capacity u p).trans m)
  have r : 1 ≤ bitsAt C N := by unfold logarithmic at g;omega
  have z : (N:ℝ)^C ≤ 2*(bitsAt C N:ℝ) := by
    have t : (N:ℝ)^C < (bitsAt C N:ℝ)+1 := Nat.lt_floor_add_one _
    linarith [show (1:ℝ) ≤ bitsAt C N by exact_mod_cast r]
  have t := log_le_log (by positivity) z
  rw [log_rpow (by positivity),log_mul (by norm_num) (by positivity)] at t
  exact ⟨g,by linarith only [t,(div_le_iff₀ (by positivity : 0 < C/2)).mp y]⟩

theorem scaled (h : Regular a b N) (m : r ∈ window a b N)
    (t : C/2*log N ≤ log (bitsAt C N)) :
    gain b C/1024*N*log N*(1/(r:ℝ)) ≤ scale N (bitsAt C N) (N/(r:ℝ))/1024 := by
  obtain ⟨_,_,_,e,_⟩ := h.range m
  have s : 0 ≤ log N := by linarith [h.large]
  have g : gain b C * log N ≤ log (min (N/(r:ℝ)) (bitsAt C N)) := by
    rcases le_total (N/(r:ℝ)) (bitsAt C N) with q|q
    · rw [min_eq_left q]
      exact (mul_le_mul_of_nonneg_right (min_le_left ..) s).trans e
    rw [min_eq_right q]
    exact (mul_le_mul_of_nonneg_right (min_le_right ..) s).trans t
  have v := h.weight m (min_le_left ..) g
  unfold scale gain
  exact le_trans (le_of_eq (by ring))
    (div_le_div_of_nonneg_right v (by norm_num : (0:ℝ) ≤ 1024))

theorem peaks (h : Regular a b N) (m : r ∈ window a b N)
    (k : logarithmic N (bitsAt C N)) (t : C/2*log N ≤ log (bitsAt C N)) :
    let w := gain b C/1024*N*log N*(1/(r:ℝ))
    w ≤ peak (tau (N:=N) (D:=ShortPair (bitsAt C N)) Oval.test) r ∧
    w ≤ peak (tau (N:=N) (D:=onParabola (bitsAt C N)) ContinuousBall3.contains) r := by
  obtain ⟨p,u,_⟩ := h.range m
  obtain ⟨x,y⟩ := price_bits h.pos p u k
  exact ⟨(scaled h m t).trans x,(scaled h m t).trans y⟩

end
end EpsNets3D.Transversals.Multi
