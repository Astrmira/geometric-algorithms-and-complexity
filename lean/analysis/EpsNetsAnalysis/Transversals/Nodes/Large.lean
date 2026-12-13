module

public import EpsNetsAnalysis.Transversals.Nodes.Tiny
public import EpsNetsAnalysis.Transversals.Nodes.Length

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem large_nodes (h : 64 ≤ k) (g : 512*k ≤ n) :
    Nodes n k (depth k) (Icc (start k) (stop n k))
      (sequence (depth k) (step k)) (weightR (start k) (depth k)) := by
  have v := start_pos h
  have l : depth k < k := by unfold depth;omega
  refine ⟨l,by omega,fun _ e => (above h (mem_Icc.mp e).1).1,
    fun _ e => below h g (mem_Icc.mp e).2,distinct v (step_pos h) (step_big h) _ _,
    fun _ e => pow_pos (rad_pos v (mem_Icc.mp e).1) _,?_⟩
  intro j e
  have q := (mem_Icc.mp e).1
  obtain ⟨u,t⟩ := above h q
  exact sq_ways (by omega) (by omega) (pow_le_one₀ (rad_pos v q).le (rad_le v q)) t

theorem large_failure (I : Type) [Fintype I] (h : 64 ≤ k) (g : 512*k ≤ Fintype.card I)
    (c : Bool) :
    Fintype.card I*k < (1024 * level (sym I k) c)^2 := by
  have w := large_nodes h g
  obtain ⟨a,_,d⟩ := lengths h g
  have t := large_scale (start_pos h) (depth_big h) (step_pos h) (step_big h)
    (stop (Fintype.card I) k)
  have e : (1:ℝ) ≤ (k:ℝ)-depth k := by
    rw [le_sub_iff_add_le];exact_mod_cast (show 1+depth k ≤ k by unfold depth;omega)
  have z := w.lower d c (lt_of_lt_of_le (by nlinarith only [w.nonneg,t]) e)
  exact a.trans_lt (Nat.pow_lt_pow_left (by omega) (by decide))

end
end EpsNets3D.Transversals.Rank
