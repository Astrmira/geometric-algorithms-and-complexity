module

public import EpsNetsAnalysis.Transversals.Proof19.CrowdedRows

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

def Crowded (τ : ℕ) (f : Draw n k m) := ∃ t ∈ range (2*τ), Tight (t+1) f

theorem geometric (m : ℕ) : ∑ t ∈ range m, (1/4:ℝ)^(t+1) ≤ 1/3 := by
  simp_rw [pow_succ,←sum_mul]
  have u := geom_sum_mul (1/4:ℝ) m
  linarith [show 0 ≤ (1/4:ℝ)^m by positivity]

theorem crowded_rate (a : 3 ≤ k) (b : 0 < m) (u : 0 < n)
    (p : k ≤ n) (h : k*(2*τ)*allowance k m ^ 4 ≤ n) :
    chance (Crowded (n:=n) (k:=k) (m:=m*n) τ) ≤ 1/3 := by
  unfold Crowded
  refine (union _ _).trans (le_trans ?_ (geometric (2*τ)))
  apply sum_le_sum
  intro j g
  exact tight_rate a b u (by omega) p
    ((Nat.mul_le_mul_right _ (Nat.mul_le_mul_left k (mem_range.mp g))).trans h)

theorem sparse_draw (h : 3 ≤ k) (a : 0 < d) (b : k ≤ n) (v : 2*d*k ≤ n)
    (l : k*(2*τ)*allowance k (densityFactor d k) ^ 4 ≤ n) :
    ∃ f : Draw n k (densityFactor d k*n), ¬Omitted d f ∧ ¬Crowded τ f := by
  have g : 0 < n := by omega
  have w := available b
  have u := omit_failure a b v g
  have t := crowded_rate h (by unfold densityFactor;positivity) g b l
  obtain ⟨f,x⟩ := avoid ((either _ _).trans_lt (lt_of_le_of_lt (add_le_add u t) (by norm_num)))
  exact ⟨f,not_or.mp x⟩

theorem room (a : 0 < k) (b : 0 < m) (h : k*(2*τ)*allowance k m ^ 4 ≤ n)
    (g : j ≤ 2*τ) : k*j ≤ n := by
  have w : 0 < allowance k m := by unfold allowance factor;positivity
  exact (Nat.mul_le_mul_left k g).trans ((Nat.le_mul_of_pos_right _ (pow_pos w 4)).trans h)

end
end EpsNets3D.Transversals.Hard.Sample
