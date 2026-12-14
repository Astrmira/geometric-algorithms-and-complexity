module

public import EpsNetsAnalysis.Transversals.TreePack.Branches

@[expose] public section

namespace EpsNets3D.Transversals.TreePack
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J κ : Type} [LinearOrder κ] [DecidableEq I] [DecidableEq J]
  {s p l n : ℕ} {f : I → κ} {U V W H L R S T : Finset I} {A B : Finset J}
  {E F : J → Finset I} {i j : J} {x y z : I}


omit [DecidableEq J]

def common (E : J → Finset I) (U : Finset I) (i j : J) := U ∩ E i ∩ E j

def tailMass (s l : ℕ) := 4^(s+2)*l

structure Stage (f : I → κ) (E F : J → Finset I) (A : Finset J)
    (L U : Finset I) (s l : ℕ) : Prop where
  shared : ∀ i ∈ A, L ⊆ E i
  early : Before f L U
  large : ∀ i ∈ A, tailMass s l ≤ (F i ∩ (L ∪ U)).card
  short : ∀ i ∈ A,∀ j ∈ A, i ≠ j → ¬Alt f (common E (L ∪ U) i j) (F i) (F j) s

theorem Stage.restrict (h : Stage f E F A L U s l) (a : B ⊆ A) : Stage f E F B L U s l :=
  ⟨fun i v => h.shared i (a v),h.early,fun i v => h.large i (a v),
    fun i v j r => h.short i (a v) j (a r)⟩

theorem Stage.current (h : Stage f E F A L U s l) (v : i ∈ A)
    (a : (F i ∩ L).card < l) :
    4^(s+1)*l ≤ (F i ∩ U).card := by
  have r := h.large i v
  rw [inter_union_distrib_left,tailMass,pow_succ',mul_assoc] at r
  have t := r.trans (card_union_le ..)
  have b : l ≤ 4^(s+1)*l := Nat.le_mul_of_pos_left _ (by positivity)
  omega

theorem Stage.reduce (h : Stage f E F A L U (s+1) l) (m : ∀ i ∈ A,l ≤ (F i ∩ L).card)
    (v : Apart F A l) (y : ∀ i ∈ A,tailMass s l ≤ (F i ∩ U).card) :
    Stage f E F A ∅ U s l := by
  refine ⟨fun _ _ => empty_subset _,by simp [Before],
    by simpa using y,?_⟩
  intro i k j r d z
  obtain ⟨x,w,n,e⟩ := outside (m j r) (v j r i k d.symm)
  rw [empty_union] at z
  apply h.short j r i k d.symm
  apply z.prepend _ _ n e
  · exact fun y u => h.early x w y (mem_inter.mp (mem_inter.mp u).1).1
  · intro p q
    obtain ⟨t,c⟩ := mem_inter.mp q
    obtain ⟨b,y⟩ := mem_inter.mp t
    exact mem_inter.mpr ⟨mem_inter.mpr ⟨mem_union_right _ b,c⟩,y⟩
  exact mem_inter.mpr ⟨mem_inter.mpr ⟨mem_union_left _ w,h.shared j r w⟩,h.shared i k w⟩

end
end EpsNets3D.Transversals.TreePack
