module

public import EpsNetsAnalysis.TwoB.Envelopes
public import EpsNetsAnalysis.TwoB.DSSwitch
public import EpsNetsAnalysis.TwoB.LayerBound

@[expose] public section

namespace EpsNets3D.Transversals.FullCubic
noncomputable section
open scoped Classical
open Finset

open TwoB
variable {p q : CubicPoly} {a b c d e : ℝ} {A : Finset CubicPoly} {Z : Finset ℝ}
  {f g : ℝ → CubicPoly} {r : CubicPoly → ℝ} {n : ℕ}


def slope (p q : CubicPoly) (a b : ℝ) :=
  p.c1-q.c1+(p.c2-q.c2)*(a+b)+(p.c3-q.c3)*(a^2+a*b+b^2)

def bend (p q : CubicPoly) (a b c : ℝ) := p.c2-q.c2+(p.c3-q.c3)*(a+b+c)

def gap (p q : CubicPoly) (a : ℝ) := p.eval a-q.eval a

theorem first (p q : CubicPoly) (a b : ℝ) :
    gap p q b-gap p q a=(b-a)*slope p q a b := by
  unfold gap slope CubicPoly.eval
  ring

theorem second (p q : CubicPoly) (a b c : ℝ) :
    slope p q b c-slope p q a b=(c-a)*bend p q a b c := by
  unfold slope bend
  ring

theorem third (p q : CubicPoly) (a b c d : ℝ) :
    bend p q b c d-bend p q a b c=(d-a)*(p.c3-q.c3) := by
  unfold bend
  ring

theorem mul_neg_iff_of_pos_left {u v : ℝ} (h : 0 < u) : u*v < 0 ↔ v < 0 :=
  ⟨fun m => lt_of_not_ge (fun e => m.not_ge (mul_nonneg h.le e)),mul_neg_of_pos_of_neg h⟩

/-- 即使允许个别平局，只要相邻的差值严格交替升降，五个横标也会迫使三阶差商变号。 -/
theorem no_alternation (u : a < b) (v : b < c) (w : c < d) (z : d < e)
    (l : gap p q b < gap p q a) (m : gap p q b < gap p q c)
    (h : gap p q d < gap p q c) (k : gap p q d < gap p q e) : False := by
  have r₁ := sub_neg.mpr l
  have r₂ := sub_pos.mpr m
  have r₃ := sub_neg.mpr h
  have r₄ := sub_pos.mpr k
  rw [first,mul_neg_iff_of_pos_left (sub_pos.mpr u)] at r₁
  rw [first,mul_pos_iff_of_pos_left (sub_pos.mpr v)] at r₂
  rw [first,mul_neg_iff_of_pos_left (sub_pos.mpr w)] at r₃
  rw [first,mul_pos_iff_of_pos_left (sub_pos.mpr z)] at r₄
  have s := sub_pos.mpr (r₁.trans r₂)
  have t := sub_neg.mpr (r₃.trans r₂)
  have j := sub_pos.mpr (r₃.trans r₄)
  rw [second,mul_pos_iff_of_pos_left (sub_pos.mpr (u.trans v))] at s
  rw [second,mul_neg_iff_of_pos_left (sub_pos.mpr (v.trans w))] at t
  rw [second,mul_pos_iff_of_pos_left (sub_pos.mpr (w.trans z))] at j
  have x := sub_neg.mpr (t.trans s)
  have y := sub_pos.mpr (t.trans j)
  rw [third,mul_neg_iff_of_pos_left (sub_pos.mpr ((u.trans v).trans w))] at x
  rw [third,mul_pos_iff_of_pos_left (sub_pos.mpr ((v.trans w).trans z))] at y
  exact x.not_ge y.le

theorem four (u : a < b) (v : b < c) (w : c < d)
    (s : gap p q a=0) (t : gap p q b=0) (m : gap p q c=0) (n : gap p q d=0) :
    p=q := by
  have first_zero (x y : ℝ) (i : x < y) (e : gap p q x=0) (f : gap p q y=0) :
      slope p q x y=0 := by
    have h := first p q x y
    rw [e,f,sub_zero] at h
    exact (mul_eq_zero.mp h.symm).resolve_left (sub_ne_zero.mpr i.ne')
  have second_zero (x y z : ℝ) (i : x < z) (e : slope p q x y=0) (f : slope p q y z=0) :
      bend p q x y z=0 := by
    have h := second p q x y z
    rw [e,f,sub_zero] at h
    exact (mul_eq_zero.mp h.symm).resolve_left (sub_ne_zero.mpr i.ne')
  have h := first_zero a b u s t
  have i := first_zero b c v t m
  have j := first_zero c d w m n
  have l := second_zero a b c (u.trans v) h i
  have o := second_zero b c d (v.trans w) i j
  have g := third p q a b c d
  rw [l,o,sub_zero] at g
  have z := sub_eq_zero.mp ((mul_eq_zero.mp g.symm).resolve_left
    (sub_ne_zero.mpr ((u.trans v).trans w).ne'))
  simp [bend,z,sub_eq_zero] at l
  simp [slope,z,l,sub_eq_zero] at h
  have k : p.c0=q.c0 := by
    unfold gap CubicPoly.eval at s
    rw [z,l,h] at s
    linarith
  cases p;cases q;simp_all

theorem separate (h : a < b) (d : p ≠ q) : ∃ t ∈ Set.Ioo a b,p.eval t ≠ q.eval t := by
  obtain ⟨x,u,e⟩ := exists_between h
  obtain ⟨y,v,f⟩ := exists_between e
  obtain ⟨z,w,g⟩ := exists_between f
  obtain ⟨s,r,j⟩ := exists_between g
  by_contra! m
  apply d
  exact four v w r (sub_eq_zero.mpr (m x ⟨u,e⟩)) (sub_eq_zero.mpr (m y ⟨u.trans v,f⟩))
    (sub_eq_zero.mpr (m z ⟨(u.trans v).trans w,g⟩))
    (sub_eq_zero.mpr (m s ⟨((u.trans v).trans w).trans r,j⟩))

end
end EpsNets3D.Transversals.FullCubic
