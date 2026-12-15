module

public import EpsNetsAnalysis.Transversals.Ordered.Cover

@[expose] public section

namespace EpsNets3D.Transversals.TreePack
noncomputable section
open scoped Classical
open Finset

open Ordered
variable {I J κ : Type} [LinearOrder κ] [DecidableEq I] [DecidableEq J]
  {s p l n : ℕ} {f : I → κ} {U V W H L R S T : Finset I} {A B : Finset J}
  {E F : J → Finset I} {i j : J} {x y z : I}


/-- 用路径的共同前段定义树。位置可同深，同一路径在同深处经过的所有位置同时保留。 -/
def Paths (f : I → κ) (E : J → Finset I) :=
  ∀ ⦃i j x y⦄, x ∈ E i → y ∈ E i → f x ≤ f y → y ∈ E j → x ∈ E j

def down (f : I → κ) (E : J → Finset I) (U : Finset I) (x : I) :=
  U.filter fun y => f x ≤ f y ∧ ∃ i,x ∈ E i ∧ y ∈ E i

def spine (f : I → κ) (E : J → Finset I) (U : Finset I) :=
  U.filter fun x => U.card < 2*(down f E U x).card

def below (f : I → κ) (E : J → Finset I) (U : Finset I) (i : J) :=
  ((E i ∩ U) \ spine f E U).biUnion (down f E U)

omit [DecidableEq I] [DecidableEq J] in
theorem down_sub : down f E U x ⊆ U := filter_subset ..

omit [DecidableEq I] [DecidableEq J] in
theorem down_self (a : x ∈ U) (b : x ∈ E i) : x ∈ down f E U x :=
  mem_filter.mpr ⟨a,le_rfl,i,b,b⟩

omit [DecidableEq I] [DecidableEq J] in
theorem Paths.up (h : Paths f E) (a : y ∈ down f E U x) (m : y ∈ E i) : x ∈ E i := by
  obtain ⟨_,l,j,b,c⟩ := mem_filter.mp a
  exact h b c l m

omit [DecidableEq I] [DecidableEq J] in
theorem Paths.nested (h : Paths f E) (a : x ∈ E i) (b : y ∈ E i) (l : f x ≤ f y) :
    down f E U y ⊆ down f E U x := by
  intro z v
  obtain ⟨g,w,j,r,t⟩ := mem_filter.mp v
  exact mem_filter.mpr ⟨g,l.trans w,j,h a b l r,t⟩

omit [DecidableEq I] [DecidableEq J] in
theorem Paths.together (h : Paths f E) (a : z ∈ down f E U x) (b : z ∈ down f E U y) :
    ∃ i,x ∈ E i ∧ y ∈ E i := by
  obtain ⟨_,_,i,r,s⟩ := mem_filter.mp a
  exact ⟨i,r,h.up b s⟩

omit [DecidableEq I] [DecidableEq J] in
theorem Paths.before (h : Paths f E) (a : x ∈ spine f E U) (b : y ∈ U)
    (c : y ∉ spine f E U) (e : x ∈ E i) (m : y ∈ E i) : f x < f y := by
  by_contra! u
  exact c (mem_filter.mpr ⟨b,(mem_filter.mp a).2.trans_le
    (Nat.mul_le_mul_left 2 (card_le_card (h.nested m e u)))⟩)

omit [DecidableEq J] in
theorem Paths.spine_common (h : Paths f E) (a : x ∈ spine f E U)
    (b : y ∈ spine f E U) : ∃ i,x ∈ E i ∧ y ∈ E i := by
  have t : ¬Disjoint (down f E U x) (down f E U y) := by
    intro d
    have k := card_le_card (union_subset down_sub down_sub :
      down f E U x ∪ down f E U y ⊆ U)
    rw [card_union_of_disjoint d] at k
    have m := (mem_filter.mp a).2
    have n := (mem_filter.mp b).2
    omega
  obtain ⟨z,u,v⟩ := not_disjoint_iff.mp t
  exact h.together u v

end
end EpsNets3D.Transversals.TreePack
