module

public import EpsNetsAnalysis.Transversals.Remaining.Optima

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

variable {C V : Type} (G : Reduction C V) {A : Finset (Node C)}

def Sees (A : Finset (Node C)) (v : V) :=
  ∃ o b, G.tag o = v ∧ state o b ∈ A

theorem seen_on_max (m : MaxInd G A) (o : Occ C) : Sees G A (G.tag o) := by
  let b := !(G.reject o)
  obtain ⟨q,h,z⟩ := mem_biUnion.mp (covers_all G m (state o b))
  have out (w : Occ C) (e : o = w) : b ≠ G.reject w := by
    subst w; simp [b]
  rcases q with ⟨w,(_|_)⟩|w
  · refine ⟨w,false,?_,h⟩
    simp [hood,state,lit] at z
    rcases z with ⟨rfl,_⟩|⟨rfl,_⟩|⟨rfl,_⟩ <;> simp [G.order.stays]
  · refine ⟨w,true,?_,h⟩
    simp [hood,state,lit] at z
    rcases z with ⟨rfl,_⟩|⟨rfl,_⟩|⟨rfl,_⟩ <;> try rfl
    simpa using G.order.stays (G.order.perm.symm w)
  · simp [hood,state,lit] at z
    exact (out w z.1 z.2).elim

theorem split_seen {B : Finset (Node C)} (m : MaxInd G (A ∪ B)) (o : Occ C) :
    Sees G A (G.tag o) ∨ Sees G B (G.tag o) := by
  obtain ⟨w,b,e,h⟩ := seen_on_max G m o
  rcases mem_union.mp h with l|l
  · exact Or.inl ⟨w,b,e,l⟩
  · exact Or.inr ⟨w,b,e,l⟩

-- 每个标记只需读出一次。若该点不在最优集中，则读到另一真值。
def readAt (A : Finset (Node C)) (v : V) (D : Finset (Node C)) : Bool :=
  if h : Sees G A v then
    let p := h.choose_spec.choose
    if state h.choose p ∈ D then p else !p
  else false

theorem correct_read {J : Finset (Node C)} {x : V → Bool} (code : Codes G J x)
    {v : V} (m : Sees G A v) :
    readAt G A v (J ∩ A) = x v := by
  have k (o : Occ C) (b : Bool) (u : G.tag o = v ∧ state o b ∈ A) :
      (if state o b ∈ J ∩ A then b else !b) = x v := by
    simp only [mem_inter,code _ _,u.2,and_true,u.1]
    cases x v <;> cases b <;> rfl
  rw [readAt,dite_eq_left m]
  exact k _ _ m.choose_spec.choose_spec

variable [Fintype C]

def seenSlots (A : Finset (Node C)) := univ.filter (fun o => Sees G A (G.tag o))

theorem count_visible (h : Independent G A) :
    A.card ≤ (seenSlots G A).card + Fintype.card C := by
  have sub : A.image slot ⊆ (seenSlots G A).image Sum.inl ∪ (univ : Finset C).image Sum.inr := by
    intro q m
    obtain ⟨p,hp,rfl⟩ := mem_image.mp m
    rcases p with ⟨o,b⟩|o
    · exact mem_union_left _ (mem_image.mpr ⟨o,mem_filter.mpr
        ⟨mem_univ _,o,b,rfl,hp⟩,rfl⟩)
    · exact mem_union_right _ (mem_image.mpr ⟨o.1,mem_univ _,rfl⟩)
  rw [← card_image_of_injOn h.inj]
  exact (card_le_card sub).trans ((card_union_le ..).trans
    (Nat.add_le_add card_image_le (card_image_le.trans (card_univ ..).le)))

end
end EpsNets3D.Transversals.CheckRows
