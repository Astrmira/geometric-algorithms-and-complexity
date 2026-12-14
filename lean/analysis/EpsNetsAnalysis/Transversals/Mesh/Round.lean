module

public import EpsNetsAnalysis.Transversals.Mesh.Fill

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Mesh
open Polynomial

variable {I : Type}


variable [Fintype I] {P : I → Pt}

theorem inj (hn : 4 ≤ Fintype.card I) (g : General P) : Function.Injective P := by
  intro i j e
  by_contra b
  have small : ({i,j} : Finset I).card ≤ 4 := by simp [b]
  obtain ⟨s,hs,hc⟩ := exists_superset_card_eq small hn
  let f := equivFinOfCardEq hc
  let q : Quad I := Subtype.val ∘ f.symm
  let a : s := ⟨i,hs (by simp)⟩
  let c : s := ⟨j,hs (by simp)⟩
  apply g.1 q (Subtype.val_injective.comp f.symm.injective)
  apply Matrix.det_zero_of_row_eq (i:=f a) (j:=f c)
  · exact f.injective.ne (fun h => b (congrArg Subtype.val h))
  funext m
  simp [matrix4,q,a,c,e]

def IntegralBound (P : I → Pt) (M : ℝ) :=
  ∀ i j, (∃ z : ℤ, co (P i) j = z) ∧ |co (P i) j| ≤ M

theorem rounded (hn : 4 ≤ Fintype.card I) (R : I → Pt) :
    ∃ P : I → Pt, Function.Injective P ∧ General P ∧
      ∀ i j, (∃ z : ℤ, co (P i) j = z) ∧
        |co (P i) j - co (R i) j| ≤ (Fintype.card I:ℝ)^10 := by
  obtain ⟨P,g,s⟩ := fill R univ
  refine ⟨P,inj hn g,g,fun i j => ?_⟩
  obtain ⟨z,t,h⟩ := s (i,j) (mem_univ _)
  exact ⟨⟨z,t⟩,h.trans (by exact_mod_cast budget_le (n:=Fintype.card I) (by omega))⟩

end Mesh

end
end EpsNets3D.Transversals.Treetop
