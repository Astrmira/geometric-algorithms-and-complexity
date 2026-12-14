module

public import EpsNetsAnalysis.Transversals.Remaining.CostPlane

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

variable {I : Type} [Fintype I] {D : I → I → ℝ} {v : I} {S : Graph I} {e : Finset I}

def demands (D : I → I → ℝ) (v : I) := univ.filter fun t => t ≠ v ∧
  ¬∃ w, w ≠ v ∧ {v,w} ∈ compulsory D ∧ D w t < D v t

theorem Model.fits (f : Model D) :
    (navigate f.loyal).row v S ↔
      HalfPrice.Okay (f.data v).score (incident (optional D) v) S (demands D v) := by
  constructor
  · rintro ⟨sub,h⟩
    refine ⟨sub,fun t m => ?_⟩
    obtain ⟨n,p⟩ := (mem_filter.mp m).2
    obtain ⟨w,b,q,r⟩ := h t n
    exact ⟨{v,w},(mem_union.mp q).resolve_left (fun y => p ⟨w,b,y,r⟩),(f.hit b t).mpr r⟩
  rintro ⟨sub,h⟩
  refine ⟨sub,fun t n => ?_⟩
  by_cases u : ∃ w, w ≠ v ∧ {v,w} ∈ compulsory D ∧ D w t < D v t
  · obtain ⟨w,b,m,k⟩ := u
    exact ⟨w,b,mem_union_left _ m,k⟩
  obtain ⟨a,m,k⟩ := h t (mem_filter.mpr ⟨mem_univ _,n,u⟩)
  obtain ⟨b,p⟩ := inc.mp (sub m)
  obtain ⟨w,l,rfl⟩ := (navigate f.loyal).simple.other b p
  exact ⟨w,l,mem_union_right _ m,(f.hit l t).mp k⟩

def Model.pick (f : Model D) (v : I) (p : Finset I → ℕ) :=
  (f.data v).select p (incident (optional D) v) (demands D v)

theorem Model.picked (f : Model D) (v : I) (p : Finset I → ℕ) :
    (navigate f.loyal).row v (f.pick v p) ∧
    ∀ S, (navigate f.loyal).row v S → HalfPrice.pay p (f.pick v p) ≤ HalfPrice.pay p S := by
  obtain ⟨S,s,_⟩ := (navigate f.loyal).best v
  have b := HalfPrice.Data.minimum p (f.fits.mp s)
  exact ⟨f.fits.mpr b.1,fun _ a => (HalfPrice.Data.minimum p (f.fits.mp a)).2⟩

theorem Model.row_min (f : Model D) (v : I) :
    (f.pick v (fun _ => 1)).card = (navigate f.loyal).r v := by
  obtain ⟨S,s,e⟩ := (navigate f.loyal).best v
  obtain ⟨m,k⟩ := f.picked v (fun _ => 1)
  exact le_antisymm (by simpa [HalfPrice.pay,e] using k S s) (Stars.Task.minimal m)

end
end EpsNets3D.Transversals.Choice
