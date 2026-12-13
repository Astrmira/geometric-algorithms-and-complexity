module

public import EpsNetsAnalysis.Transversals.Parity.Maximal

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

def degree (H : Hyper I E) (F : Finset E) (i : I) := (F.filter fun e => i ∈ H.row e).card

theorem degree_pos (i : I) (h : i ∈ vertices H F) : 0 < degree H F i := by
  obtain ⟨e,he,hi⟩ := mem_biUnion.mp h
  exact card_pos.mpr ⟨e,mem_filter.mpr ⟨he,hi⟩⟩

theorem incidence (H : Hyper I E) (F : Finset E) :
    (∑ i ∈ vertices H F, degree H F i) = 3*F.card := by
  let V := vertices H F
  have step (i) : degree H F i = ∑ e ∈ F, if i ∈ H.row e then (1:ℕ) else 0 := by
    rw [← sum_filter];simp [degree]
  simp_rw [step]
  rw [sum_comm]
  have cnt (e : E) (he : e ∈ F) :
      (∑ i ∈ V, if i ∈ H.row e then (1:ℕ) else 0) = 3 := by
    rw [sum_ite_mem,inter_eq_right.mpr (sub_row H he),sum_const,H.three]
    rfl
  exact (sum_congr rfl cnt).trans (by simp [mul_comm])

def Solvable (H : Hyper I E) (J : Finset I) (G : Finset E) :=
  ∀ C ⊆ G, C.Nonempty → ∀ U : Finset I, U.card ≤ 1 →
    ∃ i ∈ vertices H C \ J, i ∉ U ∧ degree H C i = 1

theorem free_one (e : E) (h : 2 ≤ (H.row e \ J).card) : Solvable H J {e} := by
  intro C c ne U hu
  have eq := eq_of_subset_of_card_le c (by rw [card_singleton];exact card_pos.mpr ne)
  subst C
  have no : ¬H.row e \ J ⊆ U := fun v => by have := card_le_card v;omega
  obtain ⟨i,hi,hj⟩ := not_subset.mp no
  refine ⟨i,by simpa [vertices] using hi,hj,?_⟩
  apply card_eq_one.mpr
  refine ⟨e,filter_eq_self.mpr ?_⟩
  intro j h
  rw [mem_singleton.mp h]
  exact (mem_sdiff.mp hi).1

/-- 对每个非空行子集，即使任意保留一个自由顶点，也还有另一个度一顶点。 -/
theorem free_many (H : Hyper I E) (J : Finset I) (G : Finset E)
    (expand : ∀ C ⊆ G, C.Nonempty → 17*C.card < 10*(vertices H C \ J).card) :
    Solvable H J G := by
  intro C sub ne U hu
  let Y := vertices H C \ J
  have h : 17*C.card < 10*Y.card := expand _ sub ne
  have cn := card_pos.mpr ne
  by_contra! none
  have lim (i) (hi : i ∈ Y) : 2 ≤ degree H C i + (if i ∈ U then 1 else 0) := by
    have p := degree_pos _ (mem_sdiff.mp hi).1
    have t := none i hi
    split <;> grind
  have sum := sum_le_sum lim
  rw [sum_const,smul_eq_mul,sum_add_distrib,← sum_filter,sum_const,smul_eq_mul] at sum
  have right := card_le_card (show Y.filter (· ∈ U) ⊆ U from fun _ e => (mem_filter.mp e).2)
  have left := sum_le_sum_of_subset_of_nonneg (show Y ⊆ vertices H C from sdiff_subset)
    (f := degree H C) (fun _ _ _ => Nat.zero_le _)
  rw [incidence] at left
  have y : 2 ≤ Y.card := by omega
  have no : ¬Y ⊆ U := fun v => by have := card_le_card v;omega
  obtain ⟨i,hi,hj⟩ := not_subset.mp no
  have p := degree_pos _ (mem_sdiff.mp hi).1
  have t := none i hi hj
  have u : degree H C i ≤ C.card := card_le_card (filter_subset _ _)
  by_cases hn : C.card = 2 <;> omega

theorem Maximal.free (m : Maximal H s A F) (d : Disjoint F G)
    (room : F.card+G.card ≤ s) : Solvable H (region H A F) G :=
  free_many H _ G fun _ h ne =>
    m.more (d.mono_right h) ne ((Nat.add_le_add_left (card_le_card h) _).trans room)

theorem Expands.private (x : Expands H s) (room : F.card ≤ s) :
    Solvable H ∅ F := by
  apply free_many
  intro C sub ne
  rw [sdiff_empty]
  have := x C ((card_le_card sub).trans room)
  have := card_pos.mpr ne
  omega

end
end EpsNets3D.Transversals.Parity
