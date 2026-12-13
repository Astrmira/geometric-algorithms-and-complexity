module

public import EpsNetsAnalysis.Transversals.Circle.Shift

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

variable [Fintype I] {x : I → ℝ}

/-- 在当前点的正向开单位弧中取最晚的中心，再走到第一个未被这段覆盖的点。 -/
structure Jumps (p : I → ℝ) where
  chart : Chart p
  center : I → I
  jump : I → I
  short : ∀ i, arc (p i) (p (center i)) < 1
  last : ∀ i j, arc (p i) (p j) < 1 → arc (p i) (p j) ≤ arc (p i) (p (center i))
  gap : ∀ i, arc (p i) (p (center i))+1 ≤ arc (p i) (p (jump i))
  first : ∀ i j, arc (p i) (p (center i))+1 ≤ arc (p i) (p j) →
    arc (p i) (p (jump i)) ≤ arc (p i) (p j)

theorem jumps (h : Chart p) (v : 1 < opt (ringCover p)) : Nonempty (Jumps p) := by
  have w (i : I) : ∃ u, arc (p i) (p u) < 1 ∧
      ∀ j, arc (p i) (p j) < 1 → arc (p i) (p j) ≤ arc (p i) (p u) := by
    let T := univ.filter fun j => arc (p i) (p j) < 1
    obtain ⟨u,a,b⟩ := exists_max_image T (fun j => arc (p i) (p j))
      ⟨i,by simp [T]⟩
    exact ⟨u,(mem_filter.mp a).2,fun j g => b j (mem_filter.mpr ⟨mem_univ _,g⟩)⟩
  choose c a b using w
  have e (i : I) : ∃ u, arc (p i) (p (c i))+1 ≤ arc (p i) (p u) ∧
      ∀ j, arc (p i) (p (c i))+1 ≤ arc (p i) (p j) → arc (p i) (p u) ≤ arc (p i) (p j) := by
    let T := univ.filter fun j => arc (p i) (p (c i))+1 ≤ arc (p i) (p j)
    have m : T.Nonempty := by
      by_contra z
      have g : Cover (ringCover p) {c i} := by
        intro j
        refine ⟨_,mem_singleton_self _,near_diff (h i (c i)) (h i j) (h _ _) ?_ ?_⟩
        · linarith [a i,(h i j).le]
        by_contra! r
        exact z ⟨j,mem_filter.mpr ⟨mem_univ _,r⟩⟩
      exact v.not_ge (g.opt_le.trans_eq (card_singleton _))
    obtain ⟨u,r,s⟩ := exists_min_image T (fun j => arc (p i) (p j)) m
    exact ⟨u,(mem_filter.mp r).2,fun j o => s j (mem_filter.mpr ⟨mem_univ _,o⟩)⟩
  choose j g f using e
  exact ⟨⟨h,c,j,a,b,g,f⟩⟩

end
end EpsNets3D.Transversals.Circle
