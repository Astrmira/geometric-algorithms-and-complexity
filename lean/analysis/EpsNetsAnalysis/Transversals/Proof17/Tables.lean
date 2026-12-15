module

public import EpsNetsAnalysis.Transversals.Proof17.ExactLaw

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}
  {a b l s : ℝ}
open Real
variable [IsProbabilityMeasure μ]

theorem inputs (pl : Atlas.Plane4) (z : 0 < q) (m : q ≤ 61/150) (r : Rich R p q)
    {w : Cloud I} {b : Frame w} (a : Fits R w) (g : Regular w) (h : Supported μ)
    (s : Samples w b p μ) : Setup R p q μ :=
  ⟨z,m,r,h,fun _ l _ c y => s.anchors g Fan.euler h a r ⟨z.le,m.trans (by norm_num)⟩ l c y,
    beginning pl a g s,s.shallow g Prefix.shallow h⟩

omit [IsProbabilityMeasure μ] in
theorem arbitrary [Fintype J] (pl : Atlas.Plane4) (z : 0 < q) (r : Rich R p q)
    (h : Spatial R) (l : 12 ≤ opt R) :
    ∃ μ, IsProbabilityMeasure μ ∧ Setup R p q μ := by
  obtain ⟨w,a,g⟩ := h.smooth
  obtain ⟨b,μ,i,u,s⟩ := get_samples w p
  exact ⟨μ,i,inputs pl z (few h z r l).le r a g u s⟩

omit [IsProbabilityMeasure μ] in
theorem extreme [Fintype J] (pl : Atlas.Plane4) (z : 0 < q) (r : Rich R p q)
    (h : ConvexTable R) (l : 12 ≤ opt R) :
    ∃ μ, IsProbabilityMeasure μ ∧ Setup R p q μ ∧ Uniform μ ∧
      ∀ t, 3 ≤ t → vertices μ t = t := by
  obtain ⟨w,a,g,t⟩ := cloud h
  obtain ⟨b,μ,i,u,s⟩ := get_samples w p
  obtain ⟨v,e,_⟩ := h
  exact ⟨μ,i,inputs pl z (few (seen_spatial e) z r l).le r a g u s,
    uniform u (height_convex g s t),height_convex g s t⟩

end
end EpsNets3D.Transversals.Records.Large
