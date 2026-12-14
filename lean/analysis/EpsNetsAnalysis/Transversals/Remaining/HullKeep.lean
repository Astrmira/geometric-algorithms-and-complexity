module

public import EpsNetsAnalysis.Transversals.Remaining.HullTuple

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

/-- 一个样本的代表点覆盖相同测试，未被删去的代表点在缩小样本后仍是代表点。 -/
structure Shell (R : I → J → Prop) where
  take : Finset I → Finset I
  sub : ∀ S, take S ⊆ S
  hit : ∀ S j, met R S j → met R (take S) j
  persist : ∀ {S T}, T ⊆ S → ∀ i ∈ take S, i ∈ T → i ∈ take T

def soft (R : I → J → Prop) (V : Finset I) (i : I) :=
  ∀ j, R i j → ∃ k ∈ V, k ≠ i ∧ R k j

def Prune (R : I → J → Prop) (V : Finset I) :=
  ∀ L ⊆ V, (∀ i ∈ L, soft R V i) →
    ∃ A ⊆ L, L.card ≤ 4*A.card ∧ ∀ j, met R V j → met R (V \ A) j

variable {x : Fin (m+1) → I} {k : Fin (m+1)}

variable [Fintype I]

def lost (a : Shell R) (x : Fin (m+1) → I) (k : Fin (m+1)) :=
  (a.take (without x k)).card < (a.take (support x)).card ∧ x k ∉ useful R (without x k)

omit [Fintype I] in
theorem Shell.retain (a : Shell R) (x : Fin (m+1) → I) (k : Fin (m+1)) :
    (a.take (support x)).erase (x k) ⊆ a.take (without x k) := by
  intro i hi
  obtain ⟨n,h⟩ := mem_erase.mp hi
  apply a.persist (drop_le x k) i h
  have w := a.sub _ h
  rw [← reinsert x k,mem_insert] at w
  exact w.resolve_left n

theorem Shell.loss (a : Shell R) (h : lost a x k) :
    x k ∉ without x k ∧ x k ∈ a.take (support x) ∧
      (a.take (support x)).erase (x k) = a.take (without x k) := by
  have q := h.1
  have b := a.retain x k
  have r : x k ∉ without x k := by
    intro t
    have e : support x = without x k := (reinsert x k).symm.trans (insert_eq_of_mem t)
    rw [e] at q
    exact (lt_irrefl _ q)
  have g : x k ∈ a.take (support x) := by
    by_contra z
    rw [erase_eq_of_notMem z] at b
    exact q.not_ge (card_le_card b)
  exact ⟨r,g,eq_of_subset_of_card_le b (by have d := card_erase_add_one g;omega)⟩

theorem Shell.soft_loss (a : Shell R) (h : lost a x k) :
    soft R (a.take (support x)) (x k) := by
  intro j v
  have t : met R (without x k) j := by
    by_contra e
    exact h.2 (mem_filter.mpr ⟨mem_univ _,j,not_met.mp e,v⟩)
  obtain ⟨i,g,l⟩ := a.hit _ _ t
  rw [← (a.loss h).2.2,mem_erase] at g
  exact ⟨i,g.2,g.1,l⟩

theorem Shell.loss_inj (a : Shell R) :
    Set.InjOn x ↑(univ.filter (lost a x)) := by
  intro i hi j _ e
  by_contra n
  exact (a.loss (mem_filter.mp hi).2).1 (survives.mpr ⟨j,Ne.symm n,e.symm⟩)

end
end EpsNets3D.Transversals.Records
