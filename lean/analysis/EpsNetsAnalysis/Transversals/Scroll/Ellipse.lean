module

public import EpsNetsAnalysis.Transversals.Scroll.Table

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset

variable {I J : Type} [Fintype I] [Fintype J]

structure Ell where
  A : ℝ
  E : ℝ
  U : ℝ
  V : ℝ
  K : ℝ
  minor : 0 < E
  axes : E ≤ A

def quadratic (e : Ell) (p : ℝ × ℝ) :=
  e.A*p.1^2+e.E*p.2^2+e.U*p.1+e.V*p.2+e.K

def ellipsePlane (e : Ell) (s : ℝ) (p : Lift) :=
  ((e.A+e.E)/4*(p.w-p.C) + (e.E-e.A)/2*p.H +
   s*(e.U+e.V)/2*p.B+s*(e.U-e.V)/2*p.D+s^2*e.K*(p.w+p.C))/2

def pairPoint (p : ℝ × ℝ) (s : ℝ) := model (s*(p.1-p.2)) (s*(p.1+p.2))

def correction (e : Ell) (p : ℝ × ℝ) := (e.A+e.E)/4*((p.1-p.2)*(p.1+p.2))^2

theorem ellipse_identity (e : Ell) (p : ℝ × ℝ) (s : ℝ) :
    ellipsePlane e s (pairPoint p s) = s^2*(quadratic e p + s^2*correction e p) := by
  unfold ellipsePlane pairPoint model quadratic correction
  dsimp only
  ring

theorem ellipse_table (x : I → ℝ × ℝ) (f : J → Ell)
    (he : ∀ i j, quadratic (f j) (x i) ≠ 0) :
    ∃ d : ℝ, 0 < d ∧ ∀ s : ℝ, 0 < s → s < d →
    (∀ j, 0 < ellipsePlane (f j) s pole) ∧
    (∀ i, sphere (pairPoint (x i) s) ∧ F (pairPoint (x i) s) = 0 ∧
      G (pairPoint (x i) s) = 4*(s*((x i).1+(x i).2))^3*(1+(s*((x i).1-(x i).2))^2)) ∧
    (∀ i j, ellipsePlane (f j) s (pairPoint (x i) s) < 0 ↔ quadratic (f j) (x i) < 0) := by
  obtain ⟨d,hd,hd'⟩ := Relay.choose_scale (I := I × J)
    (fun p => quadratic (f p.2) (x p.1)) (fun p => correction (f p.2) (x p.1))
    (fun p => he p.1 p.2)
  obtain ⟨e,he,he'⟩ := Relay.choose_scale (fun j => (f j).E/2)
    (fun j => (f j).K) (fun j => (half_pos (f j).minor).ne')
  refine ⟨min 1 (min d e),by positivity,?_⟩
  intro s hs h
  obtain ⟨hu,hv⟩ := lt_min_iff.mp h
  obtain ⟨hsd,hse⟩ := lt_min_iff.mp hv
  refine ⟨?_,fun i => exact_model _ _,?_⟩
  · intro j
    have hq := he' (s^2) (by positivity) (by nlinarith) j
    rw [abs_of_pos (half_pos (f j).minor)] at hq
    unfold ellipsePlane pole
    dsimp only
    linarith only [(abs_lt.mp hq).1,(f j).axes]
  intro i j
  rw [ellipse_identity]
  exact keep_sign (by positivity) (hd' (s^2) (by positivity) (by nlinarith) (i,j))

-- 位移三次式给出两种二次系数，余项含有额外的一次 η。
theorem displaced (A B U V W X Y s η : ℝ) :
    let t := s*η*X
    let y := s*(1+η*Y)
    let L := t^2+y^2
    (3*A-B)/2*s*(L-2*s*y+s^2)+(B-A)/2*(y*L-3*s^2*y+2*s^3)+
      s^2*η*(U*t+V*(y-s))+s^3*η^2*W =
      s^3*η^2*(A*X^2+B*Y^2+U*X+V*Y+W+(B-A)/2*η*Y*(X^2+Y^2)) := by
  dsimp only
  ring

end
end EpsNets3D.Transversals.Scroll
