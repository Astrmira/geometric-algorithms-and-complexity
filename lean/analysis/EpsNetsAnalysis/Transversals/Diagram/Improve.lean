module

public import EpsNetsAnalysis.Transversals.Diagram.Select

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

namespace Frame
variable {D : Frame I}


def visible (D : Frame I) : Prop := ∀ i, ∃ x y, D.Solo i x y

/-- 在本点处将各个严格亏损归一成一。 -/
def loss (D : Frame I) (i : I) (x y : ℝ) (j : I) :=
  D.score i x y - D.score j x y

def gx (D : Frame I) (i : I) (x y : ℝ) (j : I) := (D.p j-D.p i) / D.loss i x y j

def gy (D : Frame I) (i : I) (x y : ℝ) (j : I) := (D.q j-D.q i) / D.loss i x y j

def excess (D : Frame I) (i : I) (x y : ℝ) (j : I) (z t : ℝ) :=
  D.gx i x y j * (z-x) + D.gy i x y j * (t-y) - 1

theorem loss_pos (h : D.Solo i x y) (a : j ≠ i) : 0 < D.loss i x y j :=
  sub_pos.mpr (h _ a)

theorem score_diff (h : D.Solo i x y) (a : j ≠ i) (z t : ℝ) :
    D.score j z t - D.score i z t = D.loss i x y j * D.excess i x y j z t := by
  have p := (loss_pos h a).ne'
  unfold excess gx gy
  field_simp
  unfold loss score
  ring

theorem distinct (V : D.visible) (h : D.Solo i x y) (a : j ≠ i) (b : k ≠ i)
    (f : D.gx i x y j = D.gx i x y k) (g : D.gy i x y j = D.gy i x y k)
    (l : D.loss i x y j ≤ D.loss i x y k) : j = k := by
  by_contra n
  obtain ⟨u,v,w⟩ := V j
  have eq : D.excess i x y j u v = D.excess i x y k u v := by rw [excess,excess,f,g]
  have q := sub_pos.mpr (w i a.symm)
  rw [score_diff h a] at q
  have e := pos_of_mul_pos_right q (loss_pos h a).le
  have p := mul_le_mul_of_nonneg_right l e.le
  rw [← score_diff h a,eq,← score_diff h b] at p
  linarith only [w k (Ne.symm n),p]

theorem hit_level (D : Frame I) (i j : I) (x y z t a b r : ℝ) (p : 0 < 1+r) :
    D.excess i x y j (x+(z-x+b)/(1+r)) (y+(t-y+b*a)/(1+r)) =
    (D.excess i x y j z t + b*(D.gx i x y j + a*D.gy i x y j) - r)/(1+r) := by
  unfold excess
  field_simp
  ring

theorem improve [Fintype I] (V : D.visible) (h : D.Solo i x y)
    (bad : D.score i z t < D.score j z t) :
    ∃ k, D.edge i k ∧ D.score i z t < D.score k z t := by
  let J := {k : I // k ≠ i}
  have u : j ≠ i := by rintro rfl; exact lt_irrefl _ bad
  let P := fun k : J => D.gx i x y k.val
  let Q := fun k : J => D.gy i x y k.val
  let A := fun k : J => D.excess i x y k.val z t
  have hx : 0 < A ⟨j,u⟩ := by
    have q := sub_pos.mpr bad
    rw [score_diff h u] at q
    exact pos_of_mul_pos_right q (loss_pos h u).le
  obtain ⟨a,ha⟩ := shear P Q (fun k l f g => by
    apply Subtype.ext
    rcases le_total (D.loss i x y k.val) (D.loss i x y l.val) with v|v
    · exact distinct V h k.property l.property f g v
    · exact (distinct V h l.property k.property f.symm g.symm v).symm)
  let B := fun k : J => P k + a*Q k
  obtain ⟨k,b,o,m,w⟩ := break_max A B ha ⟨j,u⟩ hx
  let r := A k + b * B k
  have h1 : 0 < 1+r := add_pos one_pos m
  let X := x + (z-x+b)/(1+r)
  let Y := y + (t-y+b*a)/(1+r)
  have eq (l : J) : D.excess i x y l.val X Y = (A l+b*B l-r)/(1+r) :=
    hit_level D i l.val x y z t a b r h1
  refine ⟨k.val,⟨k.property.symm,X,Y,?_,?_⟩,?_⟩
  · apply Eq.symm
    rw [← sub_eq_zero,score_diff h k.property,eq]
    simp only [r,sub_self,zero_div,mul_zero]
  · intro l li lk
    let q : J := ⟨l,li⟩
    rw [← sub_neg,score_diff h li]
    apply mul_neg_of_pos_of_neg (loss_pos h li)
    change D.excess i x y q.val X Y < 0
    rw [eq]
    exact div_neg_of_neg_of_pos (sub_neg.mpr (w q (fun e => lk (congrArg Subtype.val e)))) h1
  rw [← sub_pos,score_diff h k.property]
  exact mul_pos (loss_pos h k.property) o
end Frame

end
end EpsNets3D.Transversals.Diagram
