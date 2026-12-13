module

public import EpsNetsAnalysis.Transversals.Energy.Maximum
public import EpsNetsAnalysis.Transversals.Energy.Diagonal

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [Fintype I] {p : I → H} {w : I → ℝ} {y : I → H}

/-- 权重集中在至多 d+1 个点，重心为零。 -/
structure Balance (p : I → H) (w : I → ℝ) (R : ℝ) : Prop where
  pos : ∀ i,0 < w i
  total : ∑ i,w i = 1
  zero : ∑ i,w i • p i = 0
  energy : ∑ i,w i * ‖p i‖^2 = R
  high : 0 < R
  full : ∀ x, (∀ i,inner ℝ (p i) x = 0) → x = 0
  dim : 3 ≤ Fintype.card I

def coord (p : I → H) (w : I → ℝ) (r : ℝ) (x : H) (i : I) :=
  w i * (r*‖p i‖^2 - 2*inner ℝ (p i) x)

theorem Balance.mass (h : Balance p w R) (x : H) (r : ℝ) :
    ∑ i, coord p w r x i = r*R := by
  have g : ∑ i, w i * inner ℝ (p i) x = 0 := by
    simpa [sum_inner,real_inner_smul_left] using congrArg (fun z => inner ℝ z x) h.zero
  simp only [coord,mul_sub,sum_sub_distrib]
  rw [←h.energy,mul_sum]
  have a : ∑ i,w i*(2*inner ℝ (p i) x) = 0 := by
    rw [show (0:ℝ)=2*0 from by ring,←g,mul_sum]
    exact sum_congr rfl fun _ _ => by ring
  rw [a,sub_zero]
  exact sum_congr rfl fun _ _ => by ring

omit [Fintype I] in
theorem cv_coord (p : I → H) (w : I → ℝ) (r : ℝ) (B : Finset H) :
    Convex ℝ ((fun z : H × ℝ => coord p w r z.1) '' hull B) := by
  rintro _ ⟨x,u,rfl⟩ _ ⟨y,v,rfl⟩ a b g l e
  refine ⟨_,(convex_convexHull ℝ (lift '' (B:Set H))) u v g l e,?_⟩
  ext i
  change w i * (r*‖p i‖^2-2*inner ℝ (p i) (a • x.1+b • y.1)) =
    a*coord p w r x.1 i + b*coord p w r y.1 i
  rw [inner_add_right,real_inner_smul_right,real_inner_smul_right]
  unfold coord
  linarith only [congrArg (·*(w i*r*‖p i‖^2)) e]

theorem Balance.realize (h : Balance p w R) (g : 1 < r)
    (a : ∀ i j, j ≠ i → r*‖p j‖^2 < 2*inner ℝ (p j) (y i))
    (b : ∀ i,y i ∈ B) (i : I) :
    ∃ z ∈ hull B, coord p w r z.1 = pureVec i (r*R) := by
  have e : Set.range (fun k => coord p w r (y k)) ⊆
      (fun z : H × ℝ => coord p w r z.1) '' hull B := by
    rintro _ ⟨j,rfl⟩
    exact ⟨lift (y j),at_site (b j),rfl⟩
  exact convexHull_min e (cv_coord _ _ _ _) (diagonal _
    (mul_nonneg (by linarith) h.high.le) (fun i => h.mass _ _)
    (fun i j t => (mul_neg_of_pos_of_neg (h.pos j) (sub_neg.mpr (a i j t))).le) i)

end
end EpsNets3D.Transversals.Energy
