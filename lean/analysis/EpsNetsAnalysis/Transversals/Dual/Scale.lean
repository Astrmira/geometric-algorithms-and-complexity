module

public import EpsNetsAnalysis.Transversals.Dual.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

variable {i j : ℤ}

structure Scale (E : Ell) (i : ℤ) : Prop where
  first : stepSize i ≤ 2*E.a
  second : stepSize i ≤ 2*E.b
  first' : E.a < 2*stepSize i
  second' : E.b < 2*stepSize i
  ratio : Ratio E

theorem turned (n : Normal E) (v : InScale E i) (u : Turn) : Scale (turnE u E) i := by
  obtain ⟨x,y⟩ := v.y n
  rcases u with ⟨t,f,g⟩
  constructor
  · cases t <;> simp only [Bool.false_eq_true, ite_false, ite_true,turnE] <;> linarith [v.1,E.a_pos]
  · cases t <;> simp only [Bool.false_eq_true, ite_false, ite_true,turnE] <;> linarith [v.1,E.a_pos]
  · cases t <;> simp only [Bool.false_eq_true, ite_false, ite_true,turnE] <;> exact (by first | exact v.2 | exact y)
  · cases t <;> simp only [Bool.false_eq_true, ite_false, ite_true,turnE] <;> exact (by first | exact v.2 | exact y)
  · cases t <;> simp only [Bool.false_eq_true, ite_false, ite_true,turnE,Ratio] <;> constructor <;> linarith [n.1,n.2,E.a_pos]

theorem Scale.patch (h : Scale E i) (s : Sector E p) (k : key i p = key i q) : Safe E q := by
  obtain ⟨a,b⟩ := tiny k
  have l := neg_le_abs (p.1-q.1)
  have r := le_abs_self (p.1-q.1)
  refine ⟨?_,?_⟩
  · simp only [coords,abs_div,abs_of_pos E.a_pos,div_le_iff₀ E.a_pos,abs_le]
    constructor <;> linarith [h.first,s.right,s.left,E.a_pos]
  change -(1/8:ℝ) ≤ (q.2-E.cy)/E.b
  rw [le_div_iff₀ E.b_pos]
  linarith [le_abs_self (p.2-q.2),s.top,h.second,E.b_pos]

theorem Scale.nearby (h : Scale E i) (l : Scale F i) (s : Sector E p) (t : Sector F q)
    (a : radialSq E p < 1) (b : radialSq F q < 1)
    (k : key i p = key i q)
    (w : phase 255 (bin i E.cy) = phase 255 (bin i F.cy)) :
    F.cy-E.cy ≤ E.b/8 := by
  have g := (tiny k).2
  obtain ⟨x,y⟩ := abs_lt.mp (inner_bounds a).2
  obtain ⟨z,u⟩ := abs_lt.mp (inner_bounds b).2
  have c : |E.cy-F.cy| ≤ 4*stepSize i := by
    rw [abs_le]
    constructor <;> linarith [s.top,t.top,h.second',l.second',le_abs_self (p.2-q.2),
      neg_le_abs (p.2-q.2),step_pos i]
  have r := bin_close (bin_back w c)
  linarith [neg_le_abs (E.cy-F.cy),h.second,E.b_pos]

theorem Scale.separated (h : Scale E i) (l : Scale F j) (t : j < i)
    (w : phase 12 i = phase 12 j) : 272*F.a ≤ E.a := by
  have e : i%13=j%13 := phase_eq w
  have y : j+13 ≤ i := by omega
  have z : 8192*stepSize j ≤ stepSize i := by
    have q := zpow_le_zpow_right₀ (by norm_num : (1:ℝ) ≤ 2) y
    rw [zpow_add₀ (by norm_num : (2:ℝ) ≠ 0)] at q
    norm_num at q
    unfold stepSize
    linarith
  linarith [l.first',h.first,step_pos j]

end
end EpsNets3D.Transversals.Dual
