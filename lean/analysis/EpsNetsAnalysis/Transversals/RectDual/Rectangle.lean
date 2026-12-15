module

public import EpsNetsAnalysis.Transversals.RectDual.Lower
public import EpsNetsAnalysis.Transversals.Multi.Separation

@[expose] public section

namespace EpsNets3D.Transversals.RectDual
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Multi Real
variable {α ρ : Type} {R : ρ → α → Prop} {N r m n d k : ℕ} {t : ℝ}


open Filter Topology
variable {a b η : ℝ}

def count (a b η : ℝ) (N : ℕ) := needed (window a b N) (demand (N:=N)) η

theorem bounds (h : Regular a b N) :
    Separation N a b ((1-b)/64) 400000 (log N/log (log N)^2) (demand (N:=N)) := by
  refine ⟨h, sites test (fun _ => True) h.pos (fun _ m => (h.range m).1),?_,?_⟩
  · intro r m
    obtain ⟨p,_,_,e,j⟩ := h.range m
    have v := h.weight m (le_refl (1-b)) e
    apply le_trans _ (lower h.pos p j)
    unfold Grid.profile
    exact le_trans (le_of_eq (by ring)) (div_le_div_of_nonneg_right v (by norm_num : (0:ℝ) ≤ 64))
  intro P
  obtain ⟨k,l,u⟩ := Rows.resolution h.pos h.large h.twice
  have c := Rows.sample (R:=test) (fun i => i.property) h.pos l P
  apply c.trans ((mul_le_mul_of_nonneg_right u (Nat.cast_nonneg N)).trans_eq ?_)
  have v : 0 < log N := by linarith [h.large]
  have z : 0 < log (log N) := by linarith [h.twice]
  field_simp

theorem rectangle (l : 0 < a) (g : a < b) (h : b < 1) (u : 0 < η) (v : η < 1) :
    ∃ c : ℝ,0 < c ∧ ∀ᶠ N : ℕ in atTop,
      c*(log N/log (log N)^2) ≤ (count a b η N:ℝ) ∧
      count a b η N ≤ 1+⌊log N/log (1/η)⌋₊ := by
  have d : 0 < (1-b)/64 := by linarith
  refine ⟨_,factor_pos g d (by norm_num : (0:ℝ) < 400000) u,?_⟩
  filter_upwards [regular l g h] with N w
  have z : 0 < log N := by linarith [w.large]
  have t : 0 < log (log N) := by linarith [w.twice]
  have : Nonempty (Sample N) := admit N
  exact (bounds w).number d (by norm_num) (by positivity) u v

end
end EpsNets3D.Transversals.RectDual
