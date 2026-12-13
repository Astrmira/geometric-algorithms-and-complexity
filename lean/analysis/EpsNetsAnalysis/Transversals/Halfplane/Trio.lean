module

public import EpsNetsAnalysis.Transversals.Halfplane.Triangle
public import EpsNetsAnalysis.Transversals.Halfplane.Confined

@[expose] public section

namespace EpsNets3D.Transversals.Flat
noncomputable section
open scoped Classical
open Finset


open Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  [FiniteDimensional ℝ H] {A B P : Finset H} {u v q x : H}

variable {D : Half H} {F : J → Half H}

def Trio (F : J → Half H) (P : Finset H) :=
  ∀ U : Finset J, U.card ≤ 3 → ∃ q ∈ P, ∀ j ∈ U, q ∈ inside (F j)

theorem Trio.central [Fintype J] (d : finrank ℝ H ≤ 2) (h : Trio F P) (y : P.Nonempty) :
    ∃ x ∈ convexHull ℝ (P:Set H), ∀ j, x ∈ inside (F j) := by
  by_cases t : Nonempty J
  · let C (j : J) := convexHull ℝ (P:Set H) ∩ inside (F j)
    have w : (⋂ j ∈ (univ:Finset J), C j).Nonempty := by
      refine Convex.helly_theorem' (𝕜:=ℝ)
        (fun j _ => (convex_convexHull ..).inter (cv (F j))) ?_
      intro U _ c
      obtain ⟨q,u,v⟩ := h U (by omega)
      exact ⟨q,Set.mem_iInter.mpr fun j => Set.mem_iInter.mpr fun o =>
        ⟨subset_convexHull ℝ _ u,v j o⟩⟩
    obtain ⟨x,a⟩ := w
    have b (j) : x ∈ C j := Set.mem_iInter₂.mp a j (mem_univ _)
    exact ⟨x,(b t.some).1,fun j => (b j).2⟩
  obtain ⟨q,u⟩ := y
  exact ⟨q,subset_convexHull ℝ _ u,fun j => (t ⟨j⟩).elim⟩

theorem Trio.two [Fintype J] (d : finrank ℝ H ≤ 2) (h : Trio F P) :
    ∃ A ⊆ P, Stab F A ∧ A.card ≤ 2 := by
  obtain ⟨q,u,_⟩ := h ∅ (by simp)
  obtain ⟨x,c,g⟩ := h.central d ⟨q,u⟩
  obtain ⟨A,a,b,r,m⟩ := minimal_triangle d c
  have j : Stab F A := fun i => lifted r (g i)
  by_contra! e
  have n : 2 < A.card := e _ a j
  have l (T : Finset H) (s : T ⊆ A) (t : Stab F T) : A.card ≤ T.card := by
    have := e T (s.trans a) t
    omega
  choose f w using fun z : A => j.essential l z.val z.property
  obtain ⟨y,v,k⟩ := h (univ.image f)
    (card_image_le.trans (by rw [card_univ,Fintype.card_coe];exact b))
  have p : ∀ i, y ∈ inside (F (f i)) := fun i => k _ (mem_image_of_mem _ (mem_univ i))
  have o := not_vertex n.le f w p
  have z : y ∈ convexHull ℝ (A:Set H) := confined (by omega) r (fun i s =>
    ⟨_,w ⟨i,s⟩,g _,p ⟨i,s⟩⟩)
  obtain ⟨i,o',t⟩ := fan (by omega) o r
  exact (cshrink a o' (w ⟨i,o'⟩) z o).not_ge
    (m _ (insert_subset v ((erase_subset ..).trans a)) t)

end
end EpsNets3D.Transversals.Flat
