module

public import EpsNetsAnalysis.Transversals.Remaining.OrderChain
public import EpsNetsAnalysis.Transversals.Remaining.TaggedBlocks

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R D Q h k : ℕ} (A : Palette R D Q)

abbrev Extra (D : ℕ) := Track ⊕ Slots D

def Palette.anchor (i : Fin R) := join (times (1+4*weight D Q) (link i)) (A.line i)
def tailTag (t : Tag h D Q) : Vec (Extra D) := join 0 (stripes t)

def ceilingCost (R D Q : ℕ) := (1+4*weight D Q)^2 * base R + weight D Q

theorem Palette.anchor_norm (i : Fin R) : sq (A.anchor i) = ceilingCost R D Q := by
  rw [Palette.anchor,join_sq,times_sq,link_sq,Palette.line_norm,ceilingCost]

theorem tag_size (R : ℕ) (t : Tag h D Q) : sq (tailTag t) ≤ ceilingCost R D Q := by
  rw [tailTag,join_sq,sq_nil,zero_add,ceilingCost]
  apply (tag_le t).trans
  exact le_add_of_nonneg_left (mul_nonneg (_root_.sq_nonneg _) (by unfold base; positivity))

theorem Palette.anchor_order (i j u : Fin R) (a : delta i j < delta u j) :
    diff (A.anchor i) (A.anchor j) < diff (A.anchor u) (A.anchor j) := by
  simp only [Palette.anchor,join_diff,times_diff]
  apply scale_order (by unfold weight; positivity) (link_order i j u a) _ (sq_nonneg _)
  have y := diff_upper (A.line i) (A.line j)
  rw [A.line_norm,A.line_norm] at y
  linarith

theorem Palette.anchor_protect (a : 0 < h) (b : k+1 ≤ 2^h)
    (U : Palette R (8*h) Q) (i : Fin R) (S : Finset (Fin R)) (p : S.card ≤ k) :
    ∃ t : Tag h (8*h) Q, ∀ u, i ≠ u → u ∈ S ∨ delta i u ≤ 2 →
      diff (U.anchor i) (tailTag t) < diff (U.anchor u) (tailTag t) := by
  obtain ⟨w,d⟩ := spread a b U i S p
  refine ⟨U.written i w,fun u ne m => ?_⟩
  simp only [Palette.anchor,tailTag,join_diff,far_zero,times_sq,link_sq]
  exact add_lt_add_right (U.distinguished i u w (d u ne m)) _

def makeCage (a : 0 < h) (b : k+1 ≤ 2^h) (U : Palette R (8*h) Q) :
    Cage R k (Extra (8*h)) (Tag h (8*h) Q) where
  root := U.anchor
  tag := tailTag
  cap := ceilingCost R (8*h) Q
  nonneg := by unfold ceilingCost weight base;positivity
  root_le i := (U.anchor_norm i).le
  tag_le := tag_size R
  order := U.anchor_order
  protect := Palette.anchor_protect a b U

theorem dimension (h : ℕ) :
    Fintype.card ((Axis h ⊕ Extra (8*h)) ⊕ Unit) = 17+48*h := by
  rw [axis_size]
  simp [Extra,Track,Slots,Block]
  omega

end
end EpsNets3D.Transversals.Parametric
