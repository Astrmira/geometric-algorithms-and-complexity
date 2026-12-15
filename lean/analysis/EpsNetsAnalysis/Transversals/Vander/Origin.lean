module

public import EpsNetsAnalysis.Transversals.Vander.Panel
public import EpsNetsAnalysis.Transversals.Vander.Sandwich
public import EpsNetsAnalysis.Transversals.Vander.Diameter

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

open PowerSlice CurveOrder
variable {I J : Type} {U S A : Finset I} {p q : I} {V Y : I → ℝ}
  {l r c o : ℝ} {D : ℕ}

variable {F : Panel b}


structure Origin (F : Panel b) (o s : ℝ) : Prop where
  in_x : o ∈ Set.Icc F.L F.R
  in_y : s ∈ Set.Icc F.C F.D
  root : F.P.eval o+F.Q.eval s=0

structure Tail (F : Panel b) (o s v y : ℝ) : Prop where
  hit : F.valid v y
  left : v < o
  above : s < y
  cap : 0 ≤ F.P.eval v+F.Q.eval F.D
  away : F.L+fraction b*(F.R-F.L) ≤ v

theorem Origin.first (r : Origin F o s) :
    Growth b (back F.P o) (o-F.L) :=
  back_growth F.dp (F.first.mono (Set.Icc_subset_Icc le_rfl r.in_x.2))

theorem Origin.second (r : Origin F o s) :
    Growth b (front F.Q s) (F.D-s) :=
  front_growth F.dq (F.second.mono (Set.Icc_subset_Icc r.in_y.1 le_rfl))

theorem Origin.test (r : Origin F o s) (v y : ℝ) :
    (front F.Q s).eval (y-s) < (back F.P o).eval (o-v) ↔ F.P.eval v+F.Q.eval y < 0 := by
  rw [front_eval,back_eval,show s+(y-s)=y by ring,sub_sub_cancel]
  constructor <;> intro h <;> linarith only [r.root,h]

theorem Tail.xpos (e : Tail F o s v y) : 0 < o-v := sub_pos.mpr e.left

theorem Tail.ypos (e : Tail F o s v y) : 0 < y-s := sub_pos.mpr e.above

theorem Tail.width (e : Tail F o s v y) : o-v ≤ o-F.L :=
  sub_le_sub_left e.hit.1.1 _

theorem Tail.height (e : Tail F o s v y) : y-s ≤ F.D-s :=
  sub_le_sub_right e.hit.2.1.2 _

theorem Tail.time (e : Tail F o s v y) (u : Origin F o s) :
    o-v ≤ o-F.L-fraction b*(o-F.L) := by
  linarith only [e.away,mul_le_mul_of_nonneg_left u.in_x.2 (frac_pos b).le]

theorem Tail.pair (e : Tail F o s v y) (u : Origin F o s) :
    ∃ i j,Pair b (back F.P o) (front F.Q s) i j (o-v) :=
  Vander.pair u.first u.second e.xpos e.width (e.ypos.trans_le e.height)

end
end EpsNets3D.Transversals.Vander
