module

public import EpsNetsAnalysis.Transversals.TreePack.Paths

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

theorem below_mem (a : x ∈ U) (b : x ∈ E i) (c : x ∉ spine f E U) :
    x ∈ below f E U i :=
  mem_biUnion.mpr ⟨x,mem_sdiff.mpr ⟨mem_inter.mpr ⟨b,a⟩,c⟩,down_self a b⟩

theorem Paths.small (h : Paths f E) : below f E U i ⊆ U \ spine f E U := by
  intro y v
  obtain ⟨x,m,t⟩ := mem_biUnion.mp v
  obtain ⟨g,n⟩ := mem_sdiff.mp m
  obtain ⟨u,l,j,a,b⟩ := mem_filter.mp t
  exact mem_sdiff.mpr ⟨u,fun w => (h.before w (mem_inter.mp g).2 n b a).not_ge l⟩

theorem Paths.half (h : Paths f E) : 2*(below f E U i).card ≤ U.card := by
  let S := (E i ∩ U) \ spine f E U
  rcases S.eq_empty_or_nonempty with e|v
  · change 2*(S.biUnion (down f E U)).card ≤ U.card
    simp [e]
  obtain ⟨x,m,w⟩ := exists_min_image S f v
  have t : below f E U i ⊆ down f E U x := by
    intro z r
    obtain ⟨y,g,b⟩ := mem_biUnion.mp r
    exact h.nested (mem_inter.mp (mem_sdiff.mp m).1).1 (mem_inter.mp (mem_sdiff.mp g).1).1
      (w y g) b
  apply (Nat.mul_le_mul_left 2 (card_le_card t)).trans
  exact le_of_not_gt fun y => (mem_sdiff.mp m).2
    (mem_filter.mpr ⟨(mem_inter.mp (mem_sdiff.mp m).1).2,y⟩)

theorem Paths.share (h : Paths f E) (a : z ∈ below f E U i) (b : z ∈ below f E U j) :
    ∃ x,x ∈ E i ∧ x ∈ E j ∧ x ∈ U ∧ x ∉ spine f E U := by
  obtain ⟨x,m,r⟩ := mem_biUnion.mp a
  obtain ⟨y,n,t⟩ := mem_biUnion.mp b
  obtain ⟨k,p,q⟩ := h.together r t
  obtain ⟨v,w⟩ := mem_sdiff.mp m
  obtain ⟨u,g⟩ := mem_sdiff.mp n
  obtain ⟨l,d⟩ := mem_inter.mp v
  obtain ⟨e,s⟩ := mem_inter.mp u
  rcases le_total (f x) (f y) with c|c
  · exact ⟨x,l,h p q c e,d,w⟩
  exact ⟨y,h q p c l,e,s,g⟩

theorem Paths.identify (h : Paths f E) (a : z ∈ below f E U i) (b : z ∈ below f E U j) :
    below f E U i ⊆ below f E U j := by
  obtain ⟨x,m,n,p,q⟩ := h.share a b
  intro y v
  obtain ⟨u,t,c⟩ := mem_biUnion.mp v
  have r := (mem_inter.mp (mem_sdiff.mp t).1).1
  rcases le_total (f u) (f x) with l|l
  · exact mem_biUnion.mpr ⟨u,mem_sdiff.mpr ⟨mem_inter.mpr
      ⟨h r m l n,(mem_inter.mp (mem_sdiff.mp t).1).2⟩,(mem_sdiff.mp t).2⟩,c⟩
  exact mem_biUnion.mpr ⟨x,mem_sdiff.mpr ⟨mem_inter.mpr ⟨n,p⟩,q⟩,h.nested m r l c⟩

theorem Paths.preceding (h : Paths f E) (a : x ∈ E i ∩ spine f E U) (b : y ∈ below f E U i) :
    f x ≤ f y := by
  obtain ⟨z,m,t⟩ := mem_biUnion.mp b
  obtain ⟨g,n⟩ := mem_sdiff.mp m
  exact (h.before (mem_inter.mp a).2 (mem_inter.mp g).2 n
    (mem_inter.mp a).1 (mem_inter.mp g).1).le.trans (mem_filter.mp t).2.1

theorem Paths.prefix (h : Paths f E) (a : z ∈ below f E U i) (b : z ∈ below f E U j) :
    E i ∩ spine f E U ⊆ E j := by
  obtain ⟨x,m,n,p,q⟩ := h.share a b
  intro y r
  obtain ⟨e,v⟩ := mem_inter.mp r
  exact h e m (h.before v p q e m).le n

end
end EpsNets3D.Transversals.TreePack
