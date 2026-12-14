module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenRestriction
public import Mathlib.Analysis.Convex.Independent
public import Mathlib.Analysis.Convex.Topology
public import Mathlib.Analysis.LocallyConvex.Separation
public import Mathlib.Analysis.InnerProductSpace.Dual

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4}

-- 凸独立是正文的凸位置条件。有限性保证其余各点的凸包闭。
theorem vertex_of_independent (h : ConvexIndependent ℝ v) (i : I) : Face v {i} := by
  have q := convexIndependent_iff_notMem_convexHull_sdiff.mp h i Set.univ
  have d := (Set.toFinite (Set.univ \ ({i} : Set I))).image v
  obtain ⟨f,t,lo,hi⟩ := geometric_hahn_banach_closed_point
    (convex_convexHull ℝ _) (d.isCompact_convexHull ℝ).isClosed q
  obtain ⟨a,rfl⟩ := (InnerProductSpace.toDual ℝ (Space 4)).surjective f
  refine ⟨(a,-inner ℝ a (v i)),fun j hj => ?_,fun j hj => ?_⟩
  · rw [mem_singleton.mp hj]
    exact add_neg_cancel _
  have u := lo (v j) (subset_convexHull ℝ _
    ⟨j,⟨Set.mem_univ _,fun e => hj (mem_singleton.mpr e)⟩,rfl⟩)
  change inner ℝ a (v j) + -inner ℝ a (v i) < 0
  rw [← sub_eq_add_neg]
  exact sub_neg.mpr (u.trans hi)

-- 在四维直接计数，切割仍然要对全体点取严格符号。
theorem convex_count_of (o : Obstruction) (h : ConvexIndependent ℝ v)
    (k : 11 ≤ Fintype.card I) :
    (Fintype.card I).choose 4 ≤
      ((univ.powersetCard 4).filter (convex_free v)).card * (11 : ℕ).choose 4 := by
  rw [← card_univ]
  apply count_fours univ (by rwa [card_univ]) (convex_free v)
  intro A _ n
  let w : A → Space 4 := fun i => v i
  have a : ConvexIndependent ℝ w :=
    h.comp_embedding (⟨Subtype.val,Subtype.val_injective⟩ : A ↪ I)
  obtain ⟨S,b,c⟩ := real_four o w (by rwa [Fintype.card_coe]) (vertex_of_independent a)
  refine ⟨S.image Subtype.val,?_,?_,?_⟩
  · intro i hi
    obtain ⟨j,_,rfl⟩ := mem_image.mp hi
    exact j.property
  · rwa [card_image_of_injective _ Subtype.val_injective]
  intro T sub m u
  obtain ⟨U,d,e,r⟩ := pull_triple sub m
  obtain ⟨p,f,g⟩ := u
  exact c U d e ⟨p,fun i hi => f _ ((r i).mp hi),fun i hi => g _ (mt (r i).mpr hi)⟩

end
end EpsNets3D.Transversals.Eleven
