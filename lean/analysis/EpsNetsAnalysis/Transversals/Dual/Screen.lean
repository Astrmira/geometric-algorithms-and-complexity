module

public import EpsNetsAnalysis.Transversals.Dual.Growth

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

def screen (d : Paint) (E : V → Ell) (j : V → ℤ) (p : X → Pt) (i : V) (x : X) :=
  Covers d (E i) (j i) (p x)

def selected (d : Paint) (E : V → Ell) (j : V → ℤ) (p : X → Pt) (i : V) (x : X) :=
  panel d (E i) (j i) (p x)

def parents (d : Paint) (E : V → Ell) (j : V → ℤ) (I : Finset V) (i : V) :=
  I.filter fun h => j i ≤ j h ∧ ∃ q, Covers d (E i) (j i) q ∧ Covers d (E h) (j h) q

theorem screen_growth [Fintype X] (d : Paint) (E : V → Ell) (j : V → ℤ) (p : X → Pt)
    (I : Finset V) :
    (Thin.views (screen d E j p) I).card ≤ I.card+1 := by
  have s : Thin.views (screen d E j p) I ⊆ insert ∅ (I.image (parents d E j I)) := by
    intro A a
    obtain ⟨x,rfl⟩ := Thin.in_views.mp a
    rcases eq_empty_or_nonempty (Thin.row (screen d E j p) I x) with b|b
    · exact mem_insert.mpr (Or.inl b)
    obtain ⟨i,w,t⟩ := exists_min_image _ j b
    obtain ⟨g,h⟩ := Thin.in_row.mp w
    refine mem_insert_of_mem (mem_image.mpr ⟨i,g,?_⟩)
    ext k
    rw [parents,mem_filter,Thin.in_row]
    constructor
    · rintro ⟨r,l,q,u,v⟩
      have f := key_up l (h.2.trans u.2.symm)
      exact ⟨r,v.1,f.trans v.2⟩
    intro r
    exact ⟨r.1,t k (Thin.in_row.mpr r),p x,h,r.2⟩
  exact (card_le_card s).trans ((card_insert_le ..).trans (Nat.succ_le_succ card_image_le))

theorem selected_growth [Fintype X] (d : Paint) (E : V → Ell) (j : V → ℤ) (p : X → Pt)
    (I : Finset V) :
    (Thin.views (selected d E j p) I).card ≤ (I.card+1)^9 := by
  let A := Thin.views (screen d E j p) I
  let B := Thin.views (fun i x => radialSq (E i) (p x) < 1) I
  have s : Thin.views (selected d E j p) I ⊆
      (A ×ˢ B).image (fun a => a.1 ∩ a.2) := by
    intro Y y
    obtain ⟨x,rfl⟩ := Thin.in_views.mp y
    refine mem_image.mpr ⟨(Thin.row (screen d E j p) I x,
      Thin.row (fun i x => radialSq (E i) (p x) < 1) I x),
      mem_product.mpr ⟨Thin.in_views.mpr ⟨x,rfl⟩,Thin.in_views.mpr ⟨x,rfl⟩⟩,?_⟩
    ext i
    simp only [mem_inter,Thin.in_row,screen,selected,panel]
    tauto
  apply ((card_le_card s).trans card_image_le).trans
  rw [card_product,show 9=8+1 by decide,pow_succ']
  exact Nat.mul_le_mul (screen_growth _ _ _ _ _)
    (growth_views _ (dual_growth E) p I)

end
end EpsNets3D.Transversals.Dual
