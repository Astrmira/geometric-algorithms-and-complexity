module

public import EpsNetsAnalysis.Transversals.Remaining.Marked

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {C V : Type} [Fintype C] (G : Reduction C V)
  {A B : Finset (Node C)}

abbrev Choice {C : Type} (A : Finset (Node C)) := {D : Finset (Node C) // D ⊆ A}

def pick (A J : Finset (Node C)) : Choice A := ⟨J ∩ A,inter_subset_right⟩

-- 剩余点必须避开两侧，且连同已选两侧仍独立，等价于删去两侧的邻域。
def rest (D : Choice A) (E : Choice B) :=
  univ.filter (fun K => Disjoint K (A ∪ B) ∧ Independent G (K ∪ (D.val ∪ E.val)))

def score (D : Choice A) (E : Choice B) :=
  D.val.card + E.val.card + (rest G D E).sup card

theorem realize (h : Independent G (A ∪ B)) (d : Disjoint A B)
    (D : Choice A) (E : Choice B) :
    ∃ J, Independent G J ∧ pick A J = D ∧ pick B J = E ∧ score G D E = J.card := by
  have sub : D.val ∪ E.val ⊆ A ∪ B := union_subset_union D.property E.property
  have m : ∅ ∈ rest G D E := mem_filter.mpr
    ⟨mem_univ _,disjoint_empty_left _,by rw [empty_union]; exact subset_free G h sub⟩
  obtain ⟨K,u,l⟩ := exists_mem_eq_sup _ ⟨∅,m⟩ card
  obtain ⟨e,f⟩ := (mem_filter.mp u).2
  refine ⟨K ∪ (D.val ∪ E.val),f,?_,?_,?_⟩
  · apply Subtype.ext
    simp only [pick]
    ext x
    simp only [mem_inter,mem_union]
    have k : x ∈ K → x ∉ A := fun a b => disjoint_left.mp e a (mem_union_left _ b)
    have z : x ∈ E.val → x ∉ A := fun a b => disjoint_left.mp d b (E.property a)
    have t : x ∈ D.val → x ∈ A := fun a => D.property a
    tauto
  · apply Subtype.ext
    simp only [pick]
    ext x
    simp only [mem_inter,mem_union]
    have k : x ∈ K → x ∉ B := fun a b => disjoint_left.mp e a (mem_union_right _ b)
    have z : x ∈ D.val → x ∉ B := fun a b => disjoint_left.mp d (D.property a) b
    have t : x ∈ E.val → x ∈ B := fun a => E.property a
    tauto
  · rw [score,l,card_union_of_disjoint (e.mono_right sub),
      card_union_of_disjoint (d.mono D.property E.property),Nat.add_comm]

theorem ceiling (h : Independent G (A ∪ B)) (d : Disjoint A B)
    (D : Choice A) (E : Choice B) : score G D E ≤ 4*Fintype.card C := by
  obtain ⟨J,i,_,_,q⟩ := realize G h d D E
  exact q.le.trans (vertex_bound G i)

theorem reaches_top (h : Independent G (A ∪ B)) (d : Disjoint A B)
    {J : Finset (Node C)} (i : Independent G J) (size : J.card = 4*Fintype.card C) :
    score G (pick A J) (pick B J) = 4*Fintype.card C := by
  apply le_antisymm (ceiling G h d _ _)
  let K := J \ (A ∪ B)
  have e : K ∪ (J ∩ A ∪ J ∩ B) = J := by
    rw [← inter_union_distrib_left]; exact sdiff_union_inter ..
  have m : K ∈ rest G (pick A J) (pick B J) :=
    mem_filter.mpr ⟨mem_univ _,sdiff_disjoint,by
      change Independent G (K ∪ (J ∩ A ∪ J ∩ B)); rwa [e]⟩
  have a : Disjoint K (J ∩ A ∪ J ∩ B) := sdiff_disjoint.mono_right
    (union_subset_union inter_subset_right inter_subset_right)
  have w := congrArg card e
  rw [card_union_of_disjoint a,card_union_of_disjoint
    (d.mono inter_subset_right inter_subset_right),size] at w
  rw [← w,Nat.add_comm]
  exact Nat.add_le_add_left (le_sup (f:=card) m) _

end
end EpsNets3D.Transversals.CheckRows
