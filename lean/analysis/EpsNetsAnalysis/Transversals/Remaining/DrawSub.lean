module

public import EpsNetsAnalysis.Transversals.Remaining.DrawRank

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {d : ℕ} {v : I → Space d}

omit [Fintype I] [Fintype A] in
theorem general_mapped {S : Finset I} {T : Finset A}
    (g : General v S) (x : A → I) (j : Function.Injective x) (m : ∀ i ∈ T, x i ∈ S) :
    General (v ∘ x) T := by
  intro U r k f
  have e : U.image x ⊆ S := by
    intro a h
    obtain ⟨i,i0,rfl⟩ := mem_image.mp h
    exact m i (r i0)
  obtain ⟨a,h⟩ := g _ e (card_image_le.trans k) (Function.extend x f (fun _ => 0))
  exact ⟨a,fun i hi => (h _ (mem_image_of_mem x hi)).trans (j.extend_apply _ _ i)⟩

theorem general_tuple (g : General v univ) {x : A → I} (j : Function.Injective x) :
    General (v ∘ x) univ := general_mapped g _ j (fun _ _ => mem_univ _)

def Selector.map {v : I → Space 3} (h : Selector v) (x : A → I) : Selector (v ∘ x) where
  normal y := h.normal (x ∘ y)
  offset y := h.offset (x ∘ y)
  proper _ := h.proper _
  through y := h.through (x ∘ y)

variable {w : I → Space 3} [DecidableEq A]

omit [Fintype I] in
theorem recompute (b : Selector w) (x : A → I) (r : ℕ) :
    facets (b.map x) id r = facets b x r := rfl

omit [Fintype I] [DecidableEq A] in
theorem points_same {x : A → I} (j : Function.Injective x) :
    points w (support x) = (points (w ∘ x) univ).image x := by
  ext i
  constructor
  · intro g
    obtain ⟨k,rfl⟩ := seen.mp ((points_sub ..) g)
    obtain ⟨a,l⟩ := (mem_filter.mp g).2
    exact mem_image.mpr ⟨k,mem_filter.mpr ⟨mem_univ _,a,fun q _ n =>
      l (x q) (seen.mpr ⟨_,rfl⟩) (fun t => n (j t))⟩,rfl⟩
  · intro g
    obtain ⟨k,e,rfl⟩ := mem_image.mp g
    obtain ⟨a,l⟩ := (mem_filter.mp e).2
    refine mem_filter.mpr ⟨seen.mpr ⟨_,rfl⟩,a,fun t h n => ?_⟩
    obtain ⟨q,rfl⟩ := seen.mp h
    exact l q (mem_univ _) (fun z => n (congrArg x z))

end
end EpsNets3D.Transversals.Records
