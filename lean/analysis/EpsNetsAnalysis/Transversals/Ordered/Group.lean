module

public import EpsNetsAnalysis.Transversals.Ordered.Prefix

@[expose] public section

namespace EpsNets3D.Transversals.Ordered
noncomputable section
open scoped Classical
open Finset

variable {I J κ : Type} [LinearOrder κ] [DecidableEq I]
  {s p l n : ℕ} {f : I → κ} {U V W L R S T : Finset I} {A : Finset J} {F : J → Finset I}


variable [Fintype I] [Fintype J] [DecidableEq J]

def Apart (F : J → Finset I) (B : Finset J) (l : ℕ) :=
  ∀ i ∈ B,∀ j ∈ B,i ≠ j → (F i ∩ F j).card < l

omit [Fintype I] in
theorem maximal (a : ∀ i,l ≤ (F i).card) :
    ∃ B : Finset J, Apart F B l ∧ ∀ j,∃ i ∈ B,l ≤ (F i ∩ F j).card := by
  let H := univ.filter (fun B : Finset J => Apart F B l)
  have v : H.Nonempty := ⟨∅,mem_filter.mpr ⟨mem_univ _,by simp [Apart]⟩⟩
  obtain ⟨B,h,e⟩ := exists_max_image H card v
  have u := (mem_filter.mp h).2
  refine ⟨B,u,?_⟩
  intro j
  by_contra! r
  have y : j ∉ B := fun b => (not_lt.mpr (a j)) (by simpa using r j b)
  have w : insert j B ∈ H := by
    refine mem_filter.mpr ⟨mem_univ _,?_⟩
    intro x g z i d
    rcases mem_insert.mp g with rfl|g₁ <;> rcases mem_insert.mp i with rfl|i₁
    · exact (d rfl).elim
    · rw [inter_comm]
      exact r z i₁
    · exact r x g₁
    exact u x g₁ z i₁ d
  have := e _ w
  rw [card_insert_of_notMem y] at this
  omega

variable {C : Type} [DecidableEq C]

omit [DecidableEq C] in
theorem occurrences (Z : Finset C) (U : C → Finset I) (B : ℕ)
    (a : ∀ i,(Z.filter fun c => i ∈ U c).card ≤ B) :
    ∑ c ∈ Z,(U c).card ≤ B*Fintype.card I := by
  have eq : (∑ c ∈ Z,(U c).card) = ∑ i : I,(Z.filter fun c => i ∈ U c).card := by
    have g (i : I) : (Z.filter fun c => i ∈ U c).card = ∑ c ∈ Z, if i ∈ U c then 1 else 0 := by
      rw [←sum_filter];simp
    simp_rw [g]
    rw [sum_comm]
    exact sum_congr rfl (fun c _ => by rw [←sum_filter];simp)
  rw [eq]
  simpa only [sum_const,card_univ,smul_eq_mul,mul_comm] using
    sum_le_sum (s:=univ) (fun i _ => a i)

structure Pieces (F : J → Finset I) (tag : J → C) (ord : C → I → κ)
    (U : C → Finset I) (s M : ℕ) : Prop where
  sub : ∀ j,F j ⊆ U (tag j)
  short : ∀ i j,tag i=tag j → ¬ Alt (ord (tag i)) (U (tag i)) (F i) (F j) s
  bound : ∀ x,∃ W : Finset C,W.card ≤ M ∧ ∀ j,x ∈ U (tag j) → tag j ∈ W


end
end EpsNets3D.Transversals.Ordered
