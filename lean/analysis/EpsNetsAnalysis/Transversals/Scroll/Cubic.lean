module

public import EpsNetsAnalysis.Transversals.Scroll.Table

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset TwoB

variable {I J : Type} [Fintype I] [Fintype J]

def slopeShift (f : J → CubicPoly) : ℝ :=
  let T := insert (0:ℝ) (univ.image fun j => (f j).c3)
  T.max' ⟨0,mem_insert_self ..⟩ + 1

theorem shift_large (f : J → CubicPoly) (j : J) : (f j).c3 < slopeShift f := by
  have h := le_max' (insert (0:ℝ) (univ.image fun j => (f j).c3)) (f j).c3
    (mem_insert_of_mem (mem_image_of_mem (fun k => (f k).c3) (mem_univ j)))
  unfold slopeShift
  linarith

def cubicRow (f : J → CubicPoly) (x z η : ℝ) :=
  (x,x^2+η*(z-slopeShift f*x^3))

def cubicTest (f : J → CubicPoly) (j : J) {η : ℝ} (h : 0 < η) : Test :=
  ⟨-η*(f j).c0,-η*(f j).c1,-1-η*(f j).c2,1,η*(slopeShift f-(f j).c3),0,
   mul_pos h (sub_pos.mpr (shift_large f j)),by norm_num⟩

def shiftError (f : J → CubicPoly) (j : J) (x z : ℝ) :=
  (slopeShift f-(f j).c3)*x*(z-slopeShift f*x^3)

theorem change_identity (f : J → CubicPoly) (j : J) (x z : ℝ) {η : ℝ} (h : 0 < η) :
    score (cubicTest f j h) (cubicRow f x z η) =
    η*(z-(f j).eval x+η*shiftError f j x z) := by
  unfold score cubicTest cubicRow den CubicPoly.eval shiftError
  dsimp only
  ring

-- 由任意严格的有限三次函数表，取同一个三次项平移和同一个正缩放，得到正斜率表。
theorem cubic_table (f : J → CubicPoly) (x z : I → ℝ)
    (he : ∀ i j, z i ≠ (f j).eval (x i)) :
    ∃ X : I → ℝ × ℝ, ∃ T : J → Test,
      (∀ i j, score (T j) (X i) ≠ 0) ∧
      (∀ i j, score (T j) (X i) < 0 ↔ z i < (f j).eval (x i)) := by
  obtain ⟨d,hd,h⟩ := Relay.choose_scale (I := I × J)
    (fun p => z p.1 - (f p.2).eval (x p.1)) (fun p => shiftError f p.2 (x p.1) (z p.1))
    (fun p => sub_ne_zero.mpr (he p.1 p.2))
  let η := d/2
  have hη : 0 < η := half_pos hd
  have e (i : I) (j : J) : |η * shiftError f j (x i) (z i)| < |z i - (f j).eval (x i)| :=
    h η hη (half_lt_self hd) (i,j)
  refine ⟨fun i => cubicRow f (x i) (z i) η,fun j => cubicTest f j hη,?_,?_⟩
  · intro i j
    rw [change_identity]
    apply mul_ne_zero hη.ne'
    intro hu
    have hs := e i j
    rw [eq_neg_of_add_eq_zero_left hu,abs_neg] at hs
    exact lt_irrefl _ hs
  intro i j
  rw [change_identity,keep_sign hη (e i j),sub_neg]

theorem cubic_to_sphere (f : J → CubicPoly) (x z : I → ℝ)
    (he : ∀ i j, z i ≠ (f j).eval (x i)) :
    ∃ X : I → ℝ × ℝ, ∃ T : J → Test, ∃ d : ℝ, 0 < d ∧ ∀ σ : ℝ, 0 < σ → σ < d →
      (∀ j, 0 < plane (T j) σ pole) ∧
      (∀ i, sphere (imagePoint (X i) σ) ∧ F (imagePoint (X i) σ) = 0 ∧
        G (imagePoint (X i) σ) = 4*σ^3*(X i).2^3*(1+(X i).1^2)) ∧
      (∀ i j, plane (T j) σ (imagePoint (X i) σ) < 0 ↔ z i < (f j).eval (x i)) := by
  obtain ⟨X,T,h₁,h₂⟩ := cubic_table f x z he
  obtain ⟨d,hd,hq⟩ := finite_table X T h₁
  refine ⟨X,T,d,hd,fun σ hσ hs => ?_⟩
  obtain ⟨a,b,c⟩ := hq σ hσ hs
  exact ⟨a,b,fun i j => (c i j).trans (h₂ i j)⟩

end
end EpsNets3D.Transversals.Scroll
