module

public import EpsNetsAnalysis.Transversals.Exchange.Even

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


theorem low_risk : ∀ᶠ H : ℕ in atTop,risk H ≤ 1/32 := by
  have w (n : ℕ) : Tendsto (fun H : ℕ => (H:ℝ)^n*exp (-(H:ℝ))) atTop (𝓝 0) :=
    (tendsto_pow_mul_exp_neg_atTop_nhds_zero n).comp tendsto_natCast_atTop_atTop
  have v := (((w 4).const_mul (4:ℝ)).add ((w 7).const_mul 4)).add
    (((w 6).const_mul 5).add (w 5))
  have l : Tendsto risk atTop (𝓝 0) := by
    simp only [mul_zero,zero_add] at v
    refine v.congr' (Eventually.of_forall fun H => ?_)
    unfold risk
    ring
  exact l.eventually (ge_mem_nhds (by norm_num))

theorem higher_power (a : 1 ≤ t) : ∃ i : ℕ,t < ((2^i:ℕ):ℝ) ∧ ((2^i:ℕ):ℝ) ≤ 2*t := by
  obtain ⟨i,h,u⟩ := exists_nat_pow_near a (by norm_num : (1:ℝ)<2)
  refine ⟨i+1,?_,?_⟩
  · exact_mod_cast u
  push_cast
  rw [pow_succ]
  linarith only [h]

theorem select_key (g : Scale H t) (a : 1 ≤ t) (y : ∃ i : ℕ,H=2^i)
    (r : p < H) :
    ∃ k,Keys H k ∧ p ≤ k ∧ (k:ℝ) ≤ 2*max (log H) p := by
  have l : 1 ≤ log H := a.trans ((le_log_iff_exp_le (Nat.cast_pos.mpr g.nz)).mpr
    (by linarith only [g.margin,exp_pos t]))
  have j := log_le_sub_one_of_pos (show (0:ℝ) < H by exact_mod_cast g.nz)
  have e := max_lt (by linarith only [j] : log H < H) r
  obtain ⟨b,u,v⟩ := higher_power (l.trans (le_max_left _ p))
  let k := min H (2^b)
  have h : max (log H) p ≤ (k:ℝ) := by
    rw [show k = min H (2^b) from rfl,Nat.cast_min]
    exact le_min e.le u.le
  have f : k ∣ H := by
    rcases min_choice H (2^b) with a|a
    · rw [show k=H from a]
    have s : 2^b ≤ H := a.symm.le.trans (min_le_left _ _)
    obtain ⟨i,eq⟩ := y
    rw [show k = 2^b from a,eq]
    rw [eq] at s
    exact pow_dvd_pow _ ((pow_le_pow_iff_right₀ (by decide : (1:ℕ)<2)).mp s)
  exact ⟨k,⟨lt_min g.nz (by positivity),min_le_left ..,f,(le_max_left ..).trans h⟩,
    (le_max_right ..).trans h, (Nat.cast_le.mpr (min_le_right H _)).trans v⟩

end
end EpsNets3D.Transversals.Exchange
