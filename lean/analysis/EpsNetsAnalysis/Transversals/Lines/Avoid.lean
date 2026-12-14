module

public import EpsNetsAnalysis.Transversals.Lines.Tilt

@[expose] public section

namespace EpsNets3D.Transversals.Lines
noncomputable section
open scoped Classical
open Finset

open Prob Real Filter Topology
variable {A E : Type} [Fintype A] [DecidableEq A] [Fintype E] [DecidableEq E]
  {m n k : ℕ} {x y z : ℝ}

/-- 加权避让估计直接比较两个期望。每个候选集可选自己的非负权重，
权重不依赖随后实现的随机样本。 -/
theorem avoid_weights [Nonempty A] (d : (A → Bool) → A → ℝ) (p : ∀ S i,0 ≤ d S i)
    (g : (A → Bool) → ℝ) (u : (Fintype.card A:ℝ)/512 ≤ (toss A).avg g) :
    ∃ P : A → Bool,∀ S : A → Bool,
      size S ≤ (Fintype.card A:ℝ)/131072 → g P ≤ potential (d S) →
      0 < ∑ i, d S i*(obs (P i)-1/4) := by
  by_contra! h
  have b (P : A → Bool) :
      1 + (g P - (Fintype.card A:ℝ)/4096) ≤ mixture d P := by
    obtain ⟨S,e,v,f⟩ := h P
    let T : (A → Bool) → ℝ := fun S =>
      exp (-16*size S-Fintype.card A/8192) * exp (∑ i,score (d S i) (P i))
    have a : T S ≤ mixture d P := single_le_sum
      (f:=T) (fun i _ => by unfold T; positivity) (mem_univ S)
    apply le_trans _ a
    unfold T
    rw [←exp_add]
    apply le_trans _ (add_one_le_exp _)
    have n : (∑ i,score (d S i) (P i)) =
        potential (d S) - ∑ i,d S i*(obs (P i)-1/4) := by
      unfold score potential
      rw [←sum_sub_distrib]
      exact sum_congr rfl fun _ _ => by ring
    rw [n]
    linarith only [v,e,f]
  have r := ((toss A).avg_le b).trans (mix_le d p)
  rw [Law.avg_add,Law.avg_const,Law.avg_sub,Law.avg_const] at r
  have a : (0:ℝ) < Fintype.card A := Nat.cast_pos.mpr Fintype.card_pos
  linarith

end
end EpsNets3D.Transversals.Lines
