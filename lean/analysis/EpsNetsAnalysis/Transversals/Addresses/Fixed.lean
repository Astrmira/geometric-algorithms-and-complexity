module

public import EpsNetsAnalysis.Transversals.Addresses.Choice

@[expose] public section

namespace EpsNets3D.Transversals.Addresses
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology
variable {k m n a b : ℕ}

open LocalBall
variable {N : ℕ} {R : ℝ} {X : Fin N → Space} {S : Finset (Fin N)}

/-- 可以逐球指定边界归属。只统计内部含有共同点的查询。 -/
def UnitTest (F : Space → Space → Prop) :=
  ∀ c p, (dist p c < 1 → F c p) ∧ (F c p → dist p c ≤ 1)

theorem open_test : UnitTest (fun c p => dist p c < 1) :=
  fun _ _ => ⟨id,le_of_lt⟩

theorem closed_test : UnitTest (fun c p => dist p c ≤ 1) :=
  fun _ _ => ⟨le_of_lt,id⟩

def StrongNet (X : Fin N → Space) (F : Space → Space → Prop) (R : ℝ)
    (S : Finset (Fin N)) :=
  ∀ c, dist common c < 1 → ⌈(N:ℝ)/R⌉₊ ≤ #{i | F c (X i)} → ∃ i ∈ S, F c (X i)

theorem AllThresholds.strong (w : AllThresholds X) (r : 1 ≤ R)
    {F : Space → Space → Prop} (u : UnitTest F) (q : StrongNet X F R S) :
    factor * min (N:ℝ) (R*(1+Real.log R)) ≤ S.card := by
  apply w R r S
  intro c a h
  have e : #{i | dist (X i) c < 1} ≤ #{i | F c (X i)} := by
    apply card_le_card
    intro i l
    exact mem_filter.mpr ⟨mem_univ _,(u c _).1 (mem_filter.mp l).2⟩
  obtain ⟨i,s,b⟩ := q c a (le_trans (Nat.ceil_le.mpr
    ((div_le_iff₀ (by linarith : 0 < R)).mpr (by rw [mul_comm];exact h))) e)
  exact ⟨i,s,(u c _).2 b⟩

/-- 四维固定序列的量词、坐标预算和全阈值下界。 -/
theorem fixed_sequence :
    0 < factor ∧ ∃ X : ℕ → Space,
    Function.Injective X ∧ (∀ i, ‖X i‖ ≤ 1/16) ∧
    (∀ i (j : Fin 4), ∃ a : ℤ, a.natAbs ≤ 2^budgetBits i ∧ X i j = a/(2^budgetBits i:ℝ)) ∧
    ∀ a d N : ℕ, Odd d → AllThresholds (fun i : Fin N => X (a+d*i.val)) :=
  ⟨factor_pos,sequence,sequence_inj,fun _ => norm_point _,coordinate,every_progression⟩

end
end EpsNets3D.Transversals.Addresses
