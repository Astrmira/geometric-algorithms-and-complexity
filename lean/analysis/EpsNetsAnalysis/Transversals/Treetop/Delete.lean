module

public import EpsNetsAnalysis.Transversals.Treetop.Count

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}


variable {I V : Type} {P : I → Pt} {q : Quad I}

theorem general_pull (g : General P) (f : V ↪ I) : General (P ∘ f) :=
  ⟨fun q e => g.1 (f ∘ q) (f.injective.comp e),
   fun q e => g.2 (f ∘ q) (f.injective.comp e)⟩

theorem delaunay_pull {a : Quad V} (h : Delaunay P q) (f : V ↪ I)
    (v : ∀ i, f (a i)=q i) : Delaunay (P ∘ f) a := by
  have t : q = f ∘ a := (funext v).symm
  subst q
  obtain ⟨l,B,c,d⟩ := h
  refine ⟨l,B,c,?_⟩
  intro i e
  apply d
  rintro ⟨j,hj⟩
  exact e ⟨j,f.injective hj⟩

theorem avoid_push (f : V ↪ I) {s : Finset V} (h : Avoid (P ∘ f) s) :
    ∃ u, Avoid P u ∧ u.card = s.card := by
  refine ⟨s.image f,?_,card_image_of_injective _ f.injective⟩
  intro q g w
  choose a u v using (fun j => mem_image.mp (w j))
  exact h a (delaunay_pull g f v) u

theorem select_sites (P : Sites k m t → Pt) {Z : ℝ}
    (hi : Function.Injective P) (hg : General P)
    (b : Mesh.IntegralBound P Z) (h : Pattern P) (s : n ≤ t*block k m) :
    ∃ P : Fin n → Pt, Function.Injective P ∧ General P ∧ Mesh.IntegralBound P Z ∧
      ∀ w, Avoid P w → k*m*w.card ≤ (m+k^2)*(t*block k m) := by
  obtain ⟨f⟩ : Nonempty (Fin n ↪ Sites k m t) :=
    Function.Embedding.nonempty_of_card_le (by rw [Fintype.card_fin,card_sites]; exact s)
  refine ⟨P ∘ f,hi.comp f.injective,general_pull hg f,fun i => b (f i),?_⟩
  intro w e
  obtain ⟨u,r,g⟩ := avoid_push f e
  have k₀ := independence h r
  rwa [g,card_sites] at k₀

end Levels

end
end EpsNets3D.Transversals.Treetop
