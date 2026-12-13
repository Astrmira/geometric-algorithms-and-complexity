module

public import EpsNetsAnalysis.Transversals.Dual.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

variable {i j : ℤ}

abbrev Offset := ↥(Finset.Icc (-131072:ℤ) 131072)
abbrev Paint := Fin 13 × Fin 256 × Offset × Offset
variable {d : Paint}

def center (E : Ell) : Pt := (E.cx,E.cy)
def target (d : Paint) (E : Ell) (i : ℤ) :=
  (grid i E.cx + (d.2.2.1:ℤ),grid i (slope (center E)) + (d.2.2.2:ℤ))

def Active (d : Paint) (E : Ell) (i : ℤ) :=
  phase 12 i = d.1 ∧ phase 255 (bin i E.cy) = d.2.1 ∧
    ∃ p : Pt, Sector E p ∧ radialSq E p < 1 ∧ key i p = target d E i

def Covers (d : Paint) (E : Ell) (i : ℤ) (p : Pt) :=
  Active d E i ∧ key i p = target d E i

def panel (d : Paint) (E : Ell) (i : ℤ) (p : Pt) :=
  Covers d E i p ∧ radialSq E p < 1

theorem offset {x y : ℝ} (h : |x-y| ≤ 68*stepSize i) :
    ∃ o : Offset, grid i x = grid i y + o.val := by
  obtain ⟨a,b⟩ := bounds i x
  obtain ⟨c,t⟩ := bounds i y
  obtain ⟨l,r⟩ := abs_le.mp h
  have u : (grid i x : ℝ) ≤ grid i y + 131072 := by
    apply le_of_mul_le_mul_right _ (step_pos i)
    linarith [step_pos i]
  have v : (grid i y : ℝ) ≤ grid i x + 131072 := by
    apply le_of_mul_le_mul_right _ (step_pos i)
    linarith [step_pos i]
  have w : grid i x ≤ grid i y+131072 := by exact_mod_cast u
  have z : grid i y ≤ grid i x+131072 := by exact_mod_cast v
  exact ⟨⟨grid i x-grid i y,mem_Icc.mpr (by omega)⟩,by simp⟩

theorem paint (h : Scale E i) (s : Sector E p) (v : radialSq E p < 1) :
    ∃ d : Paint, panel d E i p := by
  obtain ⟨w,q⟩ := inner_bounds v
  obtain ⟨o,f⟩ := offset (i:=i) (show |p.1-E.cx| ≤ 68*stepSize i by linarith [h.first',step_pos i])
  have c : |slope p-slope (center E)| ≤ 68*stepSize i := by
    obtain ⟨l,r⟩ := abs_lt.mp w
    obtain ⟨t,g⟩ := abs_lt.mp q
    simp only [slope,center,abs_le]
    constructor <;> linarith [h.first',h.second',step_pos i]
  obtain ⟨z,j⟩ := offset c
  let d := (phase 12 i,phase 255 (bin i E.cy),o,z)
  have y : key i p = target d E i := Prod.ext f j
  exact ⟨d,⟨⟨rfl,rfl,p,s,v,y⟩,y⟩,v⟩

theorem Covers.safe (s : Scale E i) (h : Covers d E i p) : Safe E p := by
  obtain ⟨q,t,_,r⟩ := h.1.2.2
  exact s.patch t (r.trans h.2.symm)

end
end EpsNets3D.Transversals.Dual
