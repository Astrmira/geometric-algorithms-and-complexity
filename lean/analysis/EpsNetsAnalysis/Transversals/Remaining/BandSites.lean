module

public import EpsNetsAnalysis.Transversals.Progress.Cover

@[expose] public section
namespace EpsNets3D.Transversals.Bands
open Finset Filter Topology
open scoped Classical
noncomputable section

abbrev Pt := ℝ × ℝ × ℝ
abbrev Ball := ContinuousBall3 ℝ

def site (K i a : ℝ) : Pt := (i+a,i^2+2*i*a,i^3+3*i^2*a+K*a^2)
def stretch (S h : ℝ) (p : Pt) : Pt := (S*h*p.1,S*p.2.1,S*h*p.2.2)

def q (h : ℝ) (p : Pt) := p.2.1^2+h^2*(p.1^2+p.2.2^2)

structure Form where
  x : ℝ
  y : ℝ
  z : ℝ
  c : ℝ

def Form.atPt (L : Form) (p : Pt) := L.x*p.1 + L.y*p.2.1 + L.z*p.2.2 + L.c
def value (h : ℝ) (L : Form) (p : Pt) := q h p + L.atPt p

def plus (L G : Form) : Form := ⟨L.x+G.x,L.y+G.y,L.z+G.z,L.c+G.c⟩
def sm (d : ℝ) (L : Form) : Form := ⟨d*L.x,d*L.y,d*L.z,d*L.c⟩

@[simp] theorem plus_apply (L G : Form) (p : Pt) :
    (plus L G).atPt p = L.atPt p + G.atPt p := by
  simp [Form.atPt,plus];ring
@[simp] theorem sm_apply (d : ℝ) (L : Form) (p : Pt) :
    (sm d L).atPt p = d*L.atPt p := by
  simp [Form.atPt,sm];ring

theorem complete (h : ℝ) (L : Form) (p : Pt) (S x y z : ℝ)
    (a : 2*h*x = -(S*L.x)) (b : 2*y = -(S*L.y)) (c : 2*h*z = -(S*L.z)) :
    BallCert.distSq (x,y,z) (stretch S h p) - (x^2+y^2+z^2-S^2*L.c) =
      S^2*value h L p := by
  simp only [BallCert.distSq,stretch,value,q,Form.atPt]
  linear_combination -S*p.1*a - S*p.2.1*b - S*p.2.2*c

theorem from_ball {S h : ℝ} (s : 0 < S) (B : Ball) :
    ∃ L : Form, ∀ p, B.contains (stretch S h p) ↔ value h L p < 0 := by
  let L : Form := ⟨-(2*h*B.cx)/S,-(2*B.cy)/S,-(2*h*B.cz)/S,
    (B.cx^2+B.cy^2+B.cz^2-B.rSq)/S^2⟩
  have u : B.cx^2+B.cy^2+B.cz^2-S^2*L.c = B.rSq := by
    unfold L;dsimp; field_simp;ring
  refine ⟨L,fun p => ?_⟩
  have v := complete h L p S B.cx B.cy B.cz
    (by unfold L;dsimp;field_simp) (by unfold L;dsimp;field_simp) (by unfold L;dsimp;field_simp)
  rw [u] at v
  rw [BallCert.test,← sub_neg,v]
  rw [← mul_zero (S^2), mul_lt_mul_iff_right₀ (show 0 < S^2 by positivity),mul_zero]

theorem to_ball {S h : ℝ} (s : 0 < S) (a : 0 < h) (L : Form) {p : Pt}
    (b : value h L p < 0) :
    ∃ B : Ball, ∀ u, B.contains (stretch S h u) ↔ value h L u < 0 := by
  let x := -(S*L.x)/(2*h)
  let y := -(S*L.y)/2
  let z := -(S*L.z)/(2*h)
  have v (t : Pt) := complete h L t S x y z
    (by unfold x;field_simp) (by unfold y;field_simp) (by unfold z;field_simp)
  have n : 0 < x^2+y^2+z^2-S^2*L.c := by
    have u : 0 ≤ BallCert.distSq (x,y,z) (stretch S h p) := by unfold BallCert.distSq;positivity
    linarith [v p,mul_neg_of_pos_of_neg (show 0 < S^2 by positivity) b]
  refine ⟨⟨x,y,z,_,n⟩,fun u => ?_⟩
  rw [BallCert.test,← sub_neg]
  change BallCert.distSq (x,y,z) _ - _ < 0 ↔ _
  rw [v u]
  rw [← mul_zero (S^2), mul_lt_mul_iff_right₀ (show 0 < S^2 by positivity),mul_zero]

end
end EpsNets3D.Transversals.Bands
