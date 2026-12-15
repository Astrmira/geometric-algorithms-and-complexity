module

public import EpsNetsAnalysis.Transversals.TimeGrid.Budget
public import EpsNetsAnalysis.Transversals.Occurrences.Groups

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

variable {I J α : Type} [DecidableEq I] [DecidableEq J] [DecidableEq α]
  {G A : J → Finset I} {Y : ℕ → Finset J} {U : α → Finset I}
  {L i : ℕ} {M C F w : ℝ} {j : J}


def queries (Y : ℕ → Finset J) (L : ℕ) := (range L).biUnion Y

omit [DecidableEq I] [DecidableEq α] in
theorem query : j ∈ queries Y L ↔ ∃ i ∈ range L,j ∈ Y i := mem_biUnion

omit [DecidableEq I] [DecidableEq J] [DecidableEq α] in
theorem occupied (u : 0 < w) (a : (2:ℝ)^i/w ≤ (A j).card) : (A j).Nonempty :=
  card_pos.mp (Nat.cast_pos.mp ((div_pos (by positivity) u).trans_le a))

theorem Budget.byKey (k : J → α) (p : 0 ≤ F)
    (b : ∑ c ∈ (queries Y L).image k,((U c).card:ℝ) ≤ C)
    (h : ∀ c ∈ (queries Y L).image k,
      Budget G (fun i => Occurrences.assigned (Y i) k c) L M (F*(U c).card)) :
    Budget G Y L M (F*C) := by
  apply (Budget.collect ((queries Y L).image k)
    (fun c i => Occurrences.assigned (Y i) k c) (fun c => F*(U c).card) h).mono
  · intro i t j v
    exact mem_biUnion.mpr ⟨k j,mem_image_of_mem _ (query.mpr ⟨i,t,v⟩),
      Occurrences.member.mpr ⟨v,rfl⟩⟩
  rw [←mul_sum]
  exact mul_le_mul_of_nonneg_left b p

end
end EpsNets3D.Transversals.TimeGrid
