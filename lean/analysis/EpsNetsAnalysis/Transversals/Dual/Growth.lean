module

public import EpsNetsAnalysis.Transversals.Dual.Paint
public import EpsNetsAnalysis.Transversals.Thin.Views
public import EpsNetsAnalysis.Transversals.Shallow.Represent

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {V X : Type} {I : Finset V} {E : V → Ell} {p : X → Pt}
  {j : V → ℤ} {d : Paint} {L : ℕ}

def dualVector (F : Ell) : Fin 5 → ℝ :=
  let a := 1/F.a^2
  let b := 1/F.b^2
  ![2*a*F.cx,2*b*F.cy,-a,-b,1-a*F.cx^2-b*F.cy^2]

def dualTest (F : Ell) : Shallow.Test 4 :=
  SampleBound.functional5 (dualVector F 0) (dualVector F 1) (dualVector F 2)
    (dualVector F 3) (dualVector F 4)

def pointVec (q : Pt) : Shallow.Vec 4 := ![q.1,q.2,q.1^2,q.2^2,1]

theorem dual_eval (F : Ell) (q : Pt) :
    dualTest F (pointVec q) = 1-radialSq F q := by
  simp [dualTest,pointVec,dualVector,SampleBound.functional5,radialSq,div_pow]
  ring

theorem dual_growth (E : V → Ell) :
    SampleBound.Growth (fun q : Pt => fun i => radialSq (E i) q < 1) 8 := by
  suffices SampleBound.LinearTest (fun q : Pt => fun i => radialSq (E i) q < 1) 5 from
    this.growth 3 (by decide)
  refine ⟨dualVector ∘ E,fun q => ⟨SampleBound.functional5 q.1 q.2 (q.1^2) (q.2^2) 1,?_⟩⟩
  intro i
  have w : SampleBound.functional5 q.1 q.2 (q.1^2) (q.2^2) 1 ((dualVector ∘ E) i) =
      1-radialSq (E i) q := by
    simp [SampleBound.functional5,dualVector,radialSq,div_pow]
    ring
  rw [w,sub_pos]

theorem growth_views [Fintype X] {P : Type} (R : P → V → Prop) (G : SampleBound.Growth R L)
    (q : X → P) (I : Finset V) :
    (Thin.views (fun i x => R (q x) i) I).card ≤ (I.card+1)^L := by
  rcases eq_empty_or_nonempty I with v|v
  · subst I
    have t : Thin.views (fun i x => R (q x) i) ∅ ⊆ {∅} := by
      intro B h
      exact mem_singleton.mpr (subset_empty.mp (Thin.sub h))
    simpa using card_le_card t
  let e := I.equivFin.symm
  let w : Fin I.card → V := fun i => (e i).val
  have s : Thin.views (fun i x => R (q x) i) I ⊆
      (SampleBound.traces R w).image (fun T => T.image w) := by
    intro B h
    obtain ⟨x,rfl⟩ := Thin.in_views.mp h
    refine mem_image.mpr ⟨_,SampleBound.mem_traces R w (q x),?_⟩
    ext i
    rw [Thin.in_row]
    constructor
    · intro h
      obtain ⟨k,b,rfl⟩ := mem_image.mp h
      exact ⟨(e k).property,(mem_filter.mp b).2⟩
    intro h
    obtain ⟨k,b⟩ := e.surjective ⟨i,h.1⟩
    have t : w k = i := congrArg Subtype.val b
    exact mem_image.mpr ⟨k,mem_filter.mpr ⟨mem_univ _,by rw [t];exact h.2⟩,t⟩
  exact (card_le_card s).trans (card_image_le.trans (G _ (card_pos.mpr v) w))

end
end EpsNets3D.Transversals.Dual
