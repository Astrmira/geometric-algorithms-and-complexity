module

public import EpsNetsAnalysis.TightBounds

@[expose] public section

namespace EpsNets3D.Transversals.Opt
noncomputable section
open scoped Classical
open Finset


variable {α ρ β : Type} {R : ρ → α → Prop} {Q : ρ → β → Prop} {ε B : ℝ}

def Maximum (R : ρ → α → Prop) (ε : ℝ) (n : ℕ) : Prop :=
  (∃ P N, P.Nonempty ∧ StrongNetAtLeast R ε P N ∧ N.card = n ∧
    ∀ T, StrongNetAtLeast R ε P T → n ≤ T.card) ∧
  (∀ P, P.Nonempty → ∃ N, StrongNetAtLeast R ε P N ∧ N.card ≤ n) ∧
  extremalStrongNetSize R ε = ((n:ℝ) : EReal)

theorem maximum [Nonempty α] (u : ∀ P : Finset α, P.Nonempty →
    ∃ N, StrongNetAtLeast R ε P N ∧ (N.card:ℝ) ≤ B) :
    ∃ n, Maximum R ε n ∧ (n:ℝ) ≤ B := by
  let S : Set ℕ := {n | ∃ P : Finset α, P.Nonempty ∧ smallestStrongNet R ε P = n}
  have low (P) (N) (e : StrongNetAtLeast R ε P N) : smallestStrongNet R ε P ≤ N.card :=
    Nat.sInf_le (s := {n | ∃ T, StrongNetAtLeast R ε P T ∧ T.card = n}) ⟨N,e,rfl⟩
  have ex (P : Finset α) (p : P.Nonempty) : ∃ N, StrongNetAtLeast R ε P N ∧
      N.card = smallestStrongNet R ε P := by
    obtain ⟨N,h,_⟩ := u P p
    exact Nat.sInf_mem (s := {n | ∃ T, StrongNetAtLeast R ε P T ∧ T.card = n}) ⟨_,N,h,rfl⟩
  have bound (n) (v : n ∈ S) : (n:ℝ) ≤ B := by
    obtain ⟨P,p,rfl⟩ := v
    obtain ⟨N,h,b⟩ := u P p
    exact (Nat.cast_le.mpr (low _ _ h)).trans b
  have c : BddAbove S :=
    ⟨⌈B⌉₊,fun n v => Nat.cast_le.mp ((bound n v).trans (Nat.le_ceil _))⟩
  obtain ⟨x⟩ := ‹Nonempty α›
  have t : sSup S ∈ S := Nat.sSup_mem ⟨_,{x},singleton_nonempty _,rfl⟩ c
  obtain ⟨P,p,w⟩ := t
  obtain ⟨N,h,r⟩ := ex P p
  refine ⟨_,⟨⟨P,N,p,h,r.trans w,fun T a => w.symm.le.trans (low _ _ a)⟩,?_,?_⟩,bound _ ⟨P,p,w⟩⟩
  · intro A g
    obtain ⟨D,b,z⟩ := ex A g
    exact ⟨D,b,z.le.trans (le_csSup c ⟨_,g,rfl⟩)⟩
  · apply le_antisymm
    · exact iSup_le fun A => EReal.coe_le_coe_iff.mpr
        (Nat.cast_le.mpr (le_csSup c ⟨_,A.property,rfl⟩))
    · exact le_iSup_of_le ⟨P,p⟩ (EReal.coe_le_coe_iff.mpr (Nat.cast_le.mpr w.ge))

theorem Maximum.transfer {n : ℕ} (m : Maximum Q ε n)
    (f : α → β) (inj : Function.Injective f) (e : ∀ x i, Q x (f i) ↔ R x i)
    (P : Finset α) (p : P.Nonempty) :
    ∃ N, StrongNetAtLeast R ε P N ∧ N.card ≤ n := by
  obtain ⟨N,h,c⟩ := m.2.1 _ (p.image f)
  let A := P.filter fun i => f i ∈ N
  have a : A.image f ⊆ N := image_subset_iff.mpr fun i v => (mem_filter.mp v).2
  refine ⟨A,⟨filter_subset _ _,?_⟩,?_⟩
  · intro x g
    have r : (P.image f).filter (Q x) = (P.filter (R x)).image f := by
      ext i
      simp [←e]
      aesop
    obtain ⟨j,v,b⟩ := h.2 x (by rw [r,card_image_of_injective _ inj,card_image_of_injective _ inj];exact g)
    obtain ⟨i,o,rfl⟩ := mem_image.mp (h.1 v)
    exact ⟨i,mem_filter.mpr ⟨o,v⟩,(e _ _).mp b⟩
  · rw [←card_image_of_injective _ inj]
    exact (card_le_card a).trans c

end
end EpsNets3D.Transversals.Opt
