module

public import EpsNetsAnalysis.BridgeWitness
public import Mathlib.Tactic.LinearCombination
public import Mathlib.Data.List.Sublists

@[expose] public section

namespace EpsNets3D.Transversals.FiniteScale
noncomputable section
open scoped Classical
open Finset

open FiniteBallTables BridgeWitness

/-- 正的幂差表示落在开球内，等于零时仍允许作为网点。 -/
def power (B : ContinuousBall3 ℝ) (p : IntPt3) : ℝ :=
  B.rSq - (((p.1:ℝ) - B.cx)^2 + ((p.2.1:ℝ) - B.cy)^2 + ((p.2.2:ℝ) - B.cz)^2)

theorem in_open (B : ContinuousBall3 ℝ) (p : IntPt3) :
    B.contains (embed p) ↔ 0 < power B p := by
  rw [power,sub_pos]
  simp only [ContinuousBall3.contains, embed, pow_two]
  rfl

def minus (a e : IntPt3) : IntPt3 := (a.1-e.1,a.2.1-e.2.1,a.2.2-e.2.2)

def quad (p : IntPt3) : ℤ := p.1*p.1+p.2.1*p.2.1+p.2.2*p.2.2

def volume (a b c : IntPt3) : ℤ :=
  a.1*(b.2.1*c.2.2-b.2.2*c.2.1)+a.2.1*(b.2.2*c.1-b.1*c.2.2)+a.2.2*(b.1*c.2.1-b.2.1*c.1)

def rel (a b c d : IntPt3) (r s t u : ℤ) : Prop :=
  r*a.1+s*b.1+t*c.1+u*d.1=0 ∧
  r*a.2.1+s*b.2.1+t*c.2.1+u*d.2.1=0 ∧
  r*a.2.2+s*b.2.2+t*c.2.2+u*d.2.2=0

theorem relation (a b c d : IntPt3) (v : ℤ) :
    rel a b c d (v*volume b c d) (v*volume c a d) (v*volume a b d) (v*volume b a c) := by
  unfold rel volume
  exact ⟨by ring, by ring, by ring⟩

def cost (a b c d e : IntPt3) (r s t u : ℤ) : ℤ :=
  r*quad a+s*quad b+t*quad c+u*quad d-(r+s+t+u)*quad e

theorem cancel_power (B : ContinuousBall3 ℝ) (a b c d e : IntPt3) {r s t u : ℤ}
    (h : rel (minus a e) (minus b e) (minus c e) (minus d e) r s t u) :
    (r:ℝ)*power B a+s*power B b+t*power B c+u*power B d-
      ((r:ℝ)+s+t+u)*power B e = -(cost a b c d e r s t u : ℝ) := by
  simp only [rel,minus] at h
  obtain ⟨hx,hy,hz⟩ := h
  have Hx := congrArg (fun i : ℤ => (i:ℝ)) hx
  have Hy := congrArg (fun i : ℤ => (i:ℝ)) hy
  have Hz := congrArg (fun i : ℤ => (i:ℝ)) hz
  dsimp [power,cost,quad] at *
  push_cast at Hx Hy Hz ⊢
  linear_combination 2*B.cx*Hx + 2*B.cy*Hy + 2*B.cz*Hz

/-- 前两点在球内，末两点是网点，第三点的要求由布尔值确定。 -/
def obstruction (a b c d e : IntPt3) (mid : Bool) : Bool :=
  let x := minus a e
  let y := minus b e
  let z := minus c e
  let w := minus d e
  let v : ℤ := if volume y z w > 0 then 1 else -1
  let r := v*volume y z w
  let s := v*volume z x w
  let t := v*volume x y w
  let u := v*volume y x z
  decide (0 < r ∧ 0 < s ∧ (if mid then 0 < t else t < 0) ∧ u < 0 ∧
    0 < r+s+t+u ∧ 0 ≤ cost a b c d e r s t u)

theorem obstruct_aux (B : ContinuousBall3 ℝ) (a b c d e : IntPt3) (mid : Bool)
    (r s t u : ℤ)
    (h : rel (minus a e) (minus b e) (minus c e) (minus d e) r s t u)
    (htest : 0 < r ∧ 0 < s ∧ (if mid then 0 < t else t < 0) ∧ u < 0 ∧
      0 < r+s+t+u ∧ 0 ≤ cost a b c d e r s t u)
    (ha : B.contains (embed a)) (hb : B.contains (embed b))
    (hc : B.contains (embed c) ↔ mid=true) (hd : ¬B.contains (embed d))
    (he : ¬B.contains (embed e)) : False := by
  obtain ⟨hr,hs,ht,hu,hv,hq⟩ := htest
  rw [in_open] at ha hb hc hd he
  have ra := mul_pos (show 0 < (r:ℝ) by exact_mod_cast hr) ha
  have sb := mul_pos (show 0 < (s:ℝ) by exact_mod_cast hs) hb
  have tc : 0 ≤ (t:ℝ)*power B c := by
    cases mid
    · exact mul_nonneg_of_nonpos_of_nonpos (by exact_mod_cast (show t<0 from ht).le)
        (not_lt.mp (fun hh => Bool.false_ne_true (hc.mp hh)))
    · exact (mul_pos (show 0<(t:ℝ) by exact_mod_cast (show 0<t from ht)) (hc.mpr rfl)).le
  have ud := mul_nonneg_of_nonpos_of_nonpos (show (u:ℝ) ≤ 0 by exact_mod_cast hu.le) (not_lt.mp hd)
  have ve := mul_nonpos_of_nonneg_of_nonpos (show 0 ≤ (r:ℝ)+s+t+u by exact_mod_cast hv.le)
    (not_lt.mp he)
  have q : 0 ≤ (cost a b c d e r s t u:ℝ) := by exact_mod_cast hq
  linarith only [cancel_power B a b c d e h,ra,sb,tc,ud,ve,q]

theorem obstruct {a b c d e : IntPt3} {mid : Bool}
    (h : obstruction a b c d e mid = true) (B : ContinuousBall3 ℝ)
    (ha : B.contains (embed a)) (hb : B.contains (embed b))
    (hc : B.contains (embed c) ↔ mid=true) (hd : ¬B.contains (embed d))
    (he : ¬B.contains (embed e)) : False := by
  let v : ℤ := if volume (minus b e) (minus c e) (minus d e) > 0 then 1 else -1
  exact obstruct_aux B a b c d e mid _ _ _ _
    (relation (minus a e) (minus b e) (minus c e) (minus d e) v)
    (of_decide_eq_true h) ha hb hc hd he

end
end EpsNets3D.Transversals.FiniteScale
