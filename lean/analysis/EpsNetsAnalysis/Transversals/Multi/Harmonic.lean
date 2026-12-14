module

public import Mathlib.Analysis.SpecialFunctions.Pow.Real

public import EpsNetsAnalysis.Transversals.Multi.Sites
public import EpsNetsAnalysis.Transversals.SwitchLine.Scales

@[expose] public section

namespace EpsNets3D.Transversals.Multi
noncomputable section
open scoped Classical
open Finset

open Real
variable {Ω : Type} [Nonempty Ω] {N k r n : ℕ} {η q : ℝ} {I G : Finset ℕ} {A : Finset Ω} {f : Ω → ℕ → ℕ}

open Filter Topology
variable {a b C δ : ℝ}


def window (a b : ℝ) (N : ℕ) := Icc ⌈(N:ℝ)^a⌉₊ ⌊(N:ℝ)^b⌋₊

def mass (I : Finset ℕ) : ℝ := ∑ r ∈ I,1/(r:ℝ)

theorem harmonic (p : 0 < n) (k : ℕ) :
    log ((k:ℝ)+1)-log n ≤ mass (Icc n k) := by
  by_cases h : n ≤ k
  · have e := sum_Icc_sub h (fun r : ℕ => log r)
    simp only [Nat.cast_add,Nat.cast_one] at e
    rw [←e]
    apply sum_le_sum
    intro r v
    have u := p.trans_le (mem_Icc.mp v).1
    rw [←log_div (by positivity) (by positivity)]
    apply (log_le_sub_one_of_pos (by positivity)).trans
    rw [add_div,div_self (by positivity)]
    linarith
  have e : (k:ℝ)+1 ≤ n := by exact_mod_cast (show k+1 ≤ n by omega)
  exact (sub_nonpos.mpr (log_le_log (by positivity) e)).trans
    (sum_nonneg fun r _ => by positivity)

theorem endpoints (a0 : 0 < a) (b : ℝ) (p : 0 < N) :
    (b-a)*log N-log 2 ≤ mass (window a b N) := by
  have x : (0:ℝ) < N := by positivity
  have u := one_le_rpow (show (1:ℝ) ≤ N by exact_mod_cast p) a0.le
  have l := Nat.le_ceil ((N:ℝ)^a)
  have e : (0:ℝ) < ⌈(N:ℝ)^a⌉₊ := by linarith
  have c := log_le_log e (show (⌈(N:ℝ)^a⌉₊:ℝ) ≤ 2*(N:ℝ)^a by
    linarith [Nat.ceil_lt_add_one (by positivity : 0 ≤ (N:ℝ)^a)])
  rw [log_mul (by norm_num) (by positivity),log_rpow x] at c
  have d := log_le_log (by positivity : 0 < (N:ℝ)^b) (Nat.lt_floor_add_one _).le
  rw [log_rpow x] at d
  exact le_trans (by linarith only [c,d]) (harmonic (Nat.cast_pos.mp e) ⌊(N:ℝ)^b⌋₊)

theorem mass_eventually (a0 : 0 < a) (ab : a < b) :
    ∀ᶠ N : ℕ in atTop, (b-a)/2*log N ≤ mass (window a b N) := by
  filter_upwards [eventually_gt_atTop 0, Switch.large_log.eventually
    (eventually_ge_atTop (log 2/((b-a)/2)))] with N p h
  exact le_trans (by linarith only [(div_le_iff₀ (by linarith : 0 < (b-a)/2)).mp h])
    (endpoints a0 b p)

end
end EpsNets3D.Transversals.Multi
