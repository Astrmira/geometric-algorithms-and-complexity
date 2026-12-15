module

public import EpsNetsAnalysis.Transversals.Proof19.FiniteChance

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Sample
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {n k d m r s j t τ : ℕ}

abbrev Edge (n k : ℕ) := ↥((univ : Finset (Fin n)).powersetCard k)
abbrev Draw (n k m : ℕ) := Fin m → Edge n k

theorem edge_size (e : Edge n k) : e.val.card = k :=
  (mem_powersetCard.mp e.property).2

theorem available (h : k ≤ n) : Nonempty (Edge n k) := by
  have s : k ≤ (univ : Finset (Fin n)).card := by simpa
  obtain ⟨t,u,v⟩ := le_card_iff_exists_subset_card.mp s
  exact ⟨⟨t,mem_powersetCard.mpr ⟨u,v⟩⟩⟩

theorem contained (S : Finset (Fin n)) :
    chance (fun e : Edge n k => e.val ⊆ S) = (S.card.choose k : ℝ) / n.choose k := by
  unfold chance avg
  rw [Fintype.card_coe,card_powersetCard,card_univ,Fintype.card_fin]
  have w := sum_coe_sort ((univ : Finset (Fin n)).powersetCard k)
    (fun t => if t ⊆ S then (1:ℝ) else 0)
  have u : (∑ e : Edge n k, if e.val ⊆ S then (1:ℝ) else 0) = S.card.choose k := by
    rw [w,sum_boole]
    have m : ((univ : Finset (Fin n)).powersetCard k).filter (· ⊆ S) = S.powersetCard k := by
      ext;simp [mem_powersetCard,and_comm]
    rw [m,card_powersetCard]
  congr 1
  refine Eq.trans ?_ u
  apply sum_congr rfl;intro e _;dsimp only;split_ifs <;> rfl

theorem repeated [DecidableEq J] [Nonempty I] (S : Finset J) (p : I → Prop) :
    chance (fun f : J → I => ∀ j ∈ S, p (f j)) = chance p ^ S.card := by
  have h (j : J) : chance (fun x => j ∈ S → p x) = if j ∈ S then chance p else 1 := by
    by_cases z : j ∈ S
    · simp [z]
    simp [z,chance]
  rw [show (fun f : J → I => ∀ j ∈ S, p (f j)) =
    (fun f : J → I => ∀ j, (fun j x => j ∈ S → p x) j (f j)) from rfl]
  have w := iid (J:=J) (fun j x => j ∈ S → p x)
  simp only [h,←prod_filter] at w
  simpa using w

end
end EpsNets3D.Transversals.Hard.Sample
