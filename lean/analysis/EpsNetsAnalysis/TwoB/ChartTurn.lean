module

public import EpsNetsAnalysis.TwoB.ArcEllipse

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {E F : Ell} {p q : Pt}

abbrev Turn := Bool × Bool × Bool

def flipVal (v : Bool) (x : ℝ) := if v then -x else x

def turnP (u : Turn) (p : Pt) : Pt :=
  (flipVal u.2.1 (if u.1 then p.2 else p.1),flipVal u.2.2 (if u.1 then p.1 else p.2))

def turnE (u : Turn) (E : Ell) : Ell :=
  ⟨(turnP u (E.cx,E.cy)).1,(turnP u (E.cx,E.cy)).2,
    if u.1 then E.b else E.a,if u.1 then E.a else E.b,
    by split <;> first | exact E.b_pos | exact E.a_pos,
    by split <;> first | exact E.b_pos | exact E.a_pos⟩

theorem flip_dist (v : Bool) (x y : ℝ) : |flipVal v x-flipVal v y| = |x-y| := by
  cases v
  · rfl
  · simp only [flipVal,ite_true]
    rw [show -x - -y = -(x-y) by ring,abs_neg]

theorem turn_sq (u : Turn) (E : Ell) (p : Pt) :
    radialSq (turnE u E) (turnP u p) = radialSq E p := by
  have k (v : Bool) (x y d : ℝ) : ((flipVal v x-flipVal v y)/d)^2 = ((x-y)/d)^2 := by
    rw [div_pow,div_pow,← sq_abs (flipVal v x-flipVal v y),flip_dist,sq_abs]
  rcases u with ⟨x,y,z⟩
  cases x <;> simp only [turnP,turnE,radialSq,Bool.false_eq_true,ite_false,ite_true,k]
  rw [add_comm]

/-- 每一个扇区只记横标落在半轴的四分之三以内的那部分。 -/
structure Sector (E : Ell) (p : Pt) : Prop where
  right : E.cx ≤ p.1
  left : p.1-E.cx ≤ 3*E.a/4
  top : E.cy ≤ p.2

theorem positive_flip (x y : ℝ) :
    ∃ v, flipVal v x-flipVal v y = |x-y| := by
  rcases le_total y x with e|e
  · exact ⟨false,(abs_of_nonneg (sub_nonneg.mpr e)).symm⟩
  · refine ⟨true,?_⟩
    change -x - -y = |x-y|
    rw [abs_of_nonpos (sub_nonpos.mpr e)]
    ring

theorem sector_cover (h : radialSq E p < 1) :
    ∃ u, Sector (turnE u E) (turnP u p) := by
  obtain ⟨f,x⟩ := positive_flip p.1 E.cx
  obtain ⟨g,y⟩ := positive_flip p.2 E.cy
  have l : flipVal f E.cx ≤ flipVal f p.1 := sub_nonneg.mp ((abs_nonneg _).trans x.ge)
  have r : flipVal g E.cy ≤ flipVal g p.2 := sub_nonneg.mp ((abs_nonneg _).trans y.ge)
  by_cases a : |p.1-E.cx| ≤ 3*E.a/4
  · exact ⟨(false,f,g),l,x.le.trans a,r⟩
  have b : |p.2-E.cy| ≤ 3*E.b/4 := by
    by_contra! e
    have i : 3/4 < |(p.1-E.cx)/E.a| := by
      rw [abs_div,abs_of_pos E.a_pos,lt_div_iff₀ E.a_pos]
      linarith
    have j : 3/4 < |(p.2-E.cy)/E.b| := by
      rw [abs_div,abs_of_pos E.b_pos,lt_div_iff₀ E.b_pos]
      linarith
    unfold radialSq at h
    have a1 := pow_lt_pow_left₀ i (by norm_num : (0:ℝ) ≤ 3/4) (by decide : 2 ≠ 0)
    have a2 := pow_lt_pow_left₀ j (by norm_num : (0:ℝ) ≤ 3/4) (by decide : 2 ≠ 0)
    rw [sq_abs] at a1 a2
    linarith only [a1,a2,h]
  exact ⟨(true,g,f),r,y.le.trans b,l⟩

/-- 四个参数距离均按第二个椭圆的相应半轴度量。 -/
structure Aligned (E F : Ell) : Prop where
  x : |E.cx-F.cx| ≤ F.a/16
  y : |E.cy-F.cy| ≤ F.b/16
  a : E.a-F.a ≤ F.a/16
  b : E.b-F.b ≤ F.b/16

theorem Aligned.turn (h : Aligned E F) (u : Turn) : Aligned (turnE u E) (turnE u F) := by
  rcases u with ⟨x,y,z⟩
  cases x
  · constructor <;> simp only [turnE,turnP,Bool.false_eq_true,ite_false,flip_dist]
    · exact h.x
    · exact h.y
    · exact h.a
    · exact h.b
  · constructor <;> simp only [turnE,turnP,ite_true,flip_dist]
    · exact h.y
    · exact h.x
    · exact h.b
    · exact h.a

theorem Aligned.vertical (h : Aligned E F) : E.cy-F.cy ≤ F.b/8 :=
  (le_abs_self _).trans (h.y.trans (by linarith only [F.b_pos]))

theorem Aligned.safe (h : Aligned E F) (s : Sector E p) : Safe F p := by
  obtain ⟨i,j⟩ := abs_le.mp h.x
  obtain ⟨k,l⟩ := abs_le.mp h.y
  constructor
  · simp only [coords,abs_div,abs_of_pos F.a_pos,div_le_iff₀ F.a_pos,abs_le]
    constructor <;> linarith only [i,j,h.a,F.a_pos,s.right,s.left]
  · simp only [coords,le_div_iff₀ F.b_pos]
    linarith only [k,s.top,F.b_pos]

end
end EpsNets3D.TwoB.Upper
