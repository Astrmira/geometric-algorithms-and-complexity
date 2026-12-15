module

public import EpsNetsAnalysis.Transversals.Lattice.Window

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph Physical Locality
namespace Physical
variable {I J : Type} [Fintype I] [Fintype J]

/-- 单源的局部核验内容。样本中与源相接的必选边是短边。 -/
structure Sample (Q : J → Site) (a : J) (R : Finset (Finset (J × J))) : Prop where
  short : ∀ i, key a i ∈ edges (forced (distP Q)) → sq (Q a) (Q i) ≤ 22500
  row_at : ∀ r ∈ R, ∃ t, t ≠ a ∧ within (Q a) (Q t) 900 ∧ r = row (distP Q) a t
  fresh : ∀ r ∈ R, Disjoint r (edges (forced (distP Q)))
  covered : ∀ t, t ≠ a → within (Q a) (Q t) 900 → Supplies Q R (row (distP Q) a t)
  fence : FourSides Q R a

def copyRows (f : J → I) (R : Finset (Finset (J × J))) :=
  R.image (fun r => r.image (rekey f))

variable {P : I → Site} {Q : J → Site} {a : J} {f : J → I}
variable {R : Finset (Finset (J × J))} {T : Finset (Finset (I × I))}

namespace Window

variable (w : Window P Q a f) (b : Sample Q a R) (h : copyRows f R ⊆ T)
include w b h

theorem supplies {U : Finset J} (m : Supplies Q R (U.image (key a))) :
    Supplies P T ((U.image f).image (key (f a))) := by
  rcases m with ⟨j,mj,k⟩|⟨r,g,sub⟩
  · obtain ⟨u,mu,rfl⟩ := mem_image.mp mj
    exact Or.inl ⟨_, mem_image.mpr ⟨_,mem_image.mpr ⟨u,mu,rfl⟩,rfl⟩,
      w.push_edge k (b.short u k)⟩
  refine Or.inr ⟨_,h (mem_image.mpr ⟨r,g,rfl⟩),?_⟩
  intro j mj
  obtain ⟨i,mi,rfl⟩ := mem_image.mp mj
  obtain ⟨u,mu,rfl⟩ := mem_image.mp (sub mi)
  exact mem_image.mpr ⟨_,mem_image.mpr ⟨u,mu,rfl⟩,(rekey_key f a u).symm⟩

theorem transport_fence {v : Bool} {d x y : ℝ} (g : Fence Q R a v d x y) :
    Fence P T (f a) v d x y := by
  induction g with
  | span U ready both =>
    refine .span _ (w.supplies b h ready) ?_
    intro j mj
    obtain ⟨i,mi,rfl⟩ := mem_image.mp mj
    rw [w.place,w.place]
    exact both i mi
  | join _ _ l r => exact .join l r

theorem all_sides : FourSides P T (f a) :=
  fun v => ⟨w.transport_fence b h (b.fence v).1, w.transport_fence b h (b.fence v).2⟩

theorem cover {i : I} (ne : i ≠ f a) (g : within (P (f a)) (P i) 900) :
    Supplies P T (row (distP P) (f a) i) := by
  obtain ⟨t,rfl⟩ := w.lookup g
  rw [w.place,w.place] at g
  rw [← w.image_row g]
  have z := w.supplies b h (b.covered t (fun e => ne (congrArg f e)) g)
  simpa only [row, image_image, Function.comp_def, rekey_key] using z

omit h in
theorem original {r : Finset (I × I)} (m : r ∈ copyRows f R) :
    ∃ i, i ≠ f a ∧ within (P (f a)) (P i) 900 ∧ r = row (distP P) (f a) i := by
  obtain ⟨q,n,rfl⟩ := mem_image.mp m
  obtain ⟨t,ne,g,rfl⟩ := b.row_at q n
  exact ⟨f t,w.inj.ne ne,by rw [w.place,w.place]; exact g,w.image_row g⟩

omit h in
theorem fresh {r : Finset (I × I)} (m : r ∈ copyRows f R) :
    Disjoint r (edges (forced (distP P))) := by
  obtain ⟨q,n,rfl⟩ := mem_image.mp m
  have l := b.fresh q n
  obtain ⟨t,_,_,rfl⟩ := b.row_at q n
  refine disjoint_left.mpr fun j mj ej => ?_
  obtain ⟨y,my,rfl⟩ := mem_image.mp mj
  obtain ⟨u,mu,rfl⟩ := mem_image.mp my
  rw [rekey_key] at ej
  exact disjoint_left.mp l (mem_image.mpr ⟨u,mu,rfl⟩) (w.pull_edge ej)

end Window
end Physical

end
end EpsNets3D.Transversals.Lattice
