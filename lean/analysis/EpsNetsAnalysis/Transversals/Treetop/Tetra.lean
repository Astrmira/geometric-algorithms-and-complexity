module

public import EpsNetsAnalysis.Transversals.Treetop.Faces
public import EpsNetsAnalysis.Transversals.Treetop.Delaunay

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Levels

variable {k m c t n : ℕ}

open Real Filter Topology

variable {l K : ℕ} {δ ε : ℝ}


def IndependentFacets (V : Fin n → Vec) (s : Finset (Fin n)) :=
  ∀ t, NoSimplex.Side V t → ¬ t ⊆ s

theorem pass_face {I : Type} [Fintype I] {P : I → Pt} {s : Finset I} {q : Quad I}
    (h : Inscribed (sphere ∘ P)) (e : Delaunay P q) (a : ∀ j, q j ∈ s) :
    ∃ u, NoSimplex.Side (sphere ∘ P) u ∧ u ⊆ s :=
  ⟨_,(side_iff h _).mpr (sphere_face e),image_subset_iff.mpr fun i _ => a i⟩

theorem project {P : Fin n → Pt} (h : Inscribed (sphere ∘ P))
    {s : Finset (Fin n)} (t : IndependentFacets (sphere ∘ P) s) : Avoid P s := by
  intro q e a
  obtain ⟨u,v,z⟩ := pass_face h e a
  exact t u v z

theorem dual {V : Fin n → Vec} {s : Finset (Fin n)} (t : NoSimplex.Transversal V s) :
    IndependentFacets V sᶜ := by
  intro u e f
  obtain ⟨i,h,g⟩ := t u e
  exact mem_compl.mp (f h) g

/-- 同一组三维整数点及其球极投影。极大真支撑面恰好是四顶点刻面。 -/
theorem tetra (e : 0 < ε) :
    ∀ᶠ n : ℕ in atTop, ∃ P : Fin n → Pt,
      Function.Injective P ∧ General P ∧ IntegerBits P ∧
      (∀ s, Avoid P s → (s.card:ℝ) ≤ bound ε n) ∧
      Inscribed (sphere ∘ P) ∧
      (∀ s, NoSimplex.Side (sphere ∘ P) s ↔ Facet4 (sphere ∘ P) s) ∧
      (∀ s, IndependentFacets (sphere ∘ P) s → (s.card:ℝ) ≤ bound ε n) ∧
      (∀ T, NoSimplex.Transversal (sphere ∘ P) T → ((n-T.card:ℕ):ℝ) ≤ bound ε n) := by
  filter_upwards [delaunay_rate e,eventually_ge_atTop 5] with n g hn
  obtain ⟨P,i,m,b,r⟩ := g
  have h := sphere_inscribed (by rwa [Fintype.card_fin]) i m
  refine ⟨P,i,m,b,r,h,side_iff h,fun s v => r s (project h v),?_⟩
  intro T w
  simpa only [card_compl,Fintype.card_fin] using r _ (project h (dual w))

end Levels

end
end EpsNets3D.Transversals.Treetop
