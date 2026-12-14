module

public import EpsNetsAnalysis.Transversals.Progress.Seven
public import EpsNetsAnalysis.Transversals.Grid.Fixed

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

-- 将整数门槛的全称命题接到全书共用的强网极值函数。
theorem H_bound_of (h : ElevenObstruction) (n : ℕ) (lo : 11 ≤ n) :
    H (ContinuousBall3.contains (F := ℝ)) n 3 ≤ n - 4 := by
  have z : 0 < n := by omega
  have nz : (n : ℝ) ≠ 0 := by positivity
  apply Nat.cast_le (α := ℝ) |>.mp
  apply Grid.H_le z (by decide)
  intro P c
  obtain ⟨S,s,k,f⟩ := upper h P (by omega)
  refine ⟨S,⟨s,fun B u => f B ?_⟩,?_⟩
  · rw [c,div_mul_cancel₀ _ nz] at u
    exact_mod_cast u
  rw [k,c]

theorem H_exact_of (h : ElevenObstruction) (n : ℕ) (lo : 11 ≤ n) (hi : n ≤ 15) :
    H (ContinuousBall3.contains (F := ℝ)) n 3 = n - 4 := by
  have z : 0 < n := by omega
  have nz : (n : ℝ) ≠ 0 := by positivity
  apply le_antisymm (H_bound_of h n lo)
  obtain ⟨P,c,miss⟩ := (exact_window h n lo hi).2
  obtain ⟨U,r,k⟩ := Grid.least (ContinuousBall3.contains (F := ℝ))
    (show 0 < ((3:ℕ):ℝ) / n by positivity) (card_pos.mp (z.trans_eq c.symm))
  have b : U.card ≤ H (ContinuousBall3.contains (F := ℝ)) n 3 :=
    le_csSup (Grid.fixed_bdd _ z (by decide : 0 < 3)) ⟨P,c,k.symm⟩
  apply le_trans _ b
  by_contra! small
  obtain ⟨B,m,d⟩ := miss U r.1 small
  obtain ⟨x,u,p⟩ := r.2 B (by rw [c,div_mul_cancel₀ _ nz,m])
  exact disjoint_left.mp d u (mem_filter.mpr ⟨r.1 u,p⟩)

end
end EpsNets3D.Transversals.Eleven
