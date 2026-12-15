module

public import EpsNetsAnalysis.Transversals.Diagram.Visit

@[expose] public section

namespace EpsNets3D.Transversals.Diagram
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {i j k r : I} {x y z t : ℝ}

namespace Frame
variable {D : Frame I}

theorem Visit.top (h : D.Visit i j y) : D.Top i (D.wall i j y) y := by
  intro k
  rcases lt_trichotomy (D.p k) (D.p i) with a|a|a
  · exact ((above a).mpr (h.left k a)).le
  · rw [D.inj a]
  rcases (h.floor k a).eq_or_lt with e|e
  · exact ((at_wall (show i ≠ k from fun e => a.ne (congrArg D.p e))).mpr e).symm.le
  exact ((below a).mpr e).le

theorem middle_le (a : D.p i < D.p j) (b : D.p j < D.p k)
    (h : D.Top j x y) : D.wall i j y ≤ D.wall i k y := by
  have lo := reverse a h
  rw [wall_flip (show j ≠ i from fun e => a.ne' (congrArg D.p e))] at lo
  have hi := between b h
  have e : D.score i (D.wall i j y) y = D.score j (D.wall i j y) y :=
    (at_wall (show i ≠ j from fun e => a.ne (congrArg D.p e))).mpr rfl
  have r : D.score k (D.wall i j y) y ≤ D.score j (D.wall i j y) y := by
    rcases (lo.trans hi).eq_or_lt with l|l
    · exact ((at_wall (show j ≠ k from fun e => b.ne (congrArg D.p e))).mpr l).symm.le
    exact ((below b).mpr l).le
  by_contra! neg
  rw [wall_flip (show i ≠ k from fun e => (a.trans b).ne (congrArg D.p e))] at neg
  exact (not_lt.mpr (r.trans_eq e.symm)) ((above (a.trans b)).mpr neg)

def Limit (D : Frame I) (v : I) (upper : Bool) (y : ℝ) : Prop :=
  ∀ x t, D.Top v x t → if upper then t ≤ y else y ≤ t

/-- 在同一纵坐标，由中间斜率的胜区唯一确定横坐标。 -/
structure Token (D : Frame I) (i j v : I) (upper : Bool) (y : ℝ) : Prop where
  visit : D.Visit i j y
  top : D.Top v (D.wall i j y) y
  unique : ∀ x, D.Top v x y → x = D.wall i j y
  edgeY : D.Limit v upper y

theorem make_token {v w : I} {u : Bool} (h : D.Visit i j y)
    (a : D.p i < D.p v) (b : D.p v < D.p w)
    (e : D.wall i j y = D.wall i v y) (f : D.wall i j y = D.wall i w y)
    (s : ∀ t, D.wall i v t ≤ D.wall i w t → if u then t ≤ y else y ≤ t) :
    D.Token i j v u y := by
  have ev := (at_wall (show i ≠ v from fun g => a.ne (congrArg D.p g))).mpr e
  have ew := (at_wall (show i ≠ w from fun g => (a.trans b).ne (congrArg D.p g))).mpr f
  have r := (at_wall (show v ≠ w from fun g => b.ne (congrArg D.p g))).mp (ev.symm.trans ew)
  refine ⟨h,fun k => (h.top k).trans_eq ev,?_,fun _ t g => s t (middle_le a b g)⟩
  intro x g
  have lo := reverse a g
  rw [wall_flip (show v ≠ i from fun l => a.ne' (congrArg D.p l)),← e] at lo
  exact le_antisymm ((between b g).trans_eq r.symm) lo

theorem Visit.token (h : D.Visit i j y) : ∃ v u, D.Token i j v u y := by
  obtain ⟨k,a,e,d⟩ := h.prior
  rcases lt_trichotomy (D.p j) (D.p k) with b|b|b
  · refine ⟨j,false,make_token h h.right b rfl e ?_⟩
    intro t g
    change y ≤ t
    by_contra! w
    unfold wall at g e
    nlinarith only [e,g,mul_pos (sub_pos.mpr d) (sub_pos.mpr w)]
  · exact (d.ne (congrArg (D.slope i) (D.inj b))).elim
  · refine ⟨k,true,make_token h a b e rfl ?_⟩
    intro t g
    exact le_of_not_gt (mt (swing e d).mpr g.not_gt)

theorem Visit.first {l : I} (h : D.Visit i j y) (b : D.Top l (D.wall i j y) y) :
    D.p i ≤ D.p l := by
  by_contra! w
  exact (b i).not_gt ((above w).mpr (h.left l w))

theorem Token.agree {v l : I} {u : Bool}
    (h : D.Token i j v u y) (g : D.Token k l v u z) : i = k ∧ j = l := by
  have e := h.edgeY _ _ g.top
  have f := g.edgeY _ _ h.top
  have eq : y = z := by cases u <;> simp only [Bool.false_eq_true,ite_false,ite_true] at e f <;> exact le_antisymm (by assumption) (by assumption)
  subst z
  have ex := h.unique _ g.top
  have a := g.visit.top
  have b := h.visit.top
  rw [ex] at a
  rw [←ex] at b
  have ei := D.inj (le_antisymm (h.visit.first a) (g.visit.first b))
  subst k
  exact ⟨rfl,h.visit.unique g.visit⟩

end Frame

end
end EpsNets3D.Transversals.Diagram
