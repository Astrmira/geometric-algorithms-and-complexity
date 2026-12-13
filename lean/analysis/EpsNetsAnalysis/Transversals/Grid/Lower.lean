module

public import EpsNetsAnalysis.Transversals.Grid.Sizes

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Substitution
variable {α ρ : Type} {R : ρ → α → Prop} {N k d : ℕ} {t : ℝ}

theorem multiple_balls : Multiple (ContinuousBall3.contains (F := ℝ)) := by
  refine ⟨?_,⟨_,ball_seed,ballModel.closed⟩,?_⟩
  · intro d _
    obtain ⟨a,b,_,r⟩ := ball_rep d (δ := 1) one_pos
    exact ⟨_,r⟩
  intro P p
  let f (x : Space) := x.1^2+x.2.1^2+x.2.2^2
  obtain ⟨x,_,h⟩ := exists_max_image P f p
  refine ⟨⟨0,0,0,f x+1,by unfold f;positivity⟩,?_⟩
  intro i m
  simpa [ContinuousBall3.contains,f,sq] using (h _ m).trans_lt (lt_add_one (f x))

theorem multiple_ellipses : Multiple (ContinuousAxisEllipse2.contains (F := ℝ)) := by
  refine ⟨fun d _ => ⟨_,ellipse_rep d⟩,⟨_,planar_seed,planarModel.closed⟩,?_⟩
  intro P p
  let f (x : Plane) := x.1^2+x.2^2
  obtain ⟨x,_,h⟩ := exists_max_image P f p
  refine ⟨⟨1,1,0,0,f x+1,one_pos,one_pos,by unfold f;positivity⟩,?_⟩
  intro i m
  simpa [ContinuousAxisEllipse2.contains,f,sq] using (h _ m).trans_lt (lt_add_one (f x))

theorem at_least_one [Infinite α] (a : 0 < N) (b : 0 < k) (u : k ≤ N) (r : Multiple R) :
    1 ≤ (H R N k : ℝ) := by
  obtain ⟨P,n,h⟩ := H_witness R a b
  have p := card_pos.mp (a.trans_eq n.symm)
  obtain ⟨A,e⟩ := r.2.2 _ p
  have z : (0:ℝ) < N := by exact_mod_cast a
  obtain ⟨U,v,c⟩ := least R (by positivity : (0:ℝ) < k/N) p
  obtain ⟨x,m,_⟩ := v.2 A (by rw [filter_true_of_mem e,n,div_mul_cancel₀ _ z.ne'];exact_mod_cast u)
  rw [←h,←c]
  exact_mod_cast (show 1 ≤ U.card from card_pos.mpr ⟨_,m⟩)

theorem H_lower [Infinite α] (a : 0 < N) (b : 0 < k) (u : k ≤ N) (r : Multiple R)
    (t : ℝ) (T : 1 ≤ t) (eq : 1/t = (k:ℝ)/N) :
    profile N t / 32 ≤ (H R N k : ℝ) := by
  have v : profile N t ≤ t*(1+Real.log t) := min_le_right ..
  have p : 0 < t := by linarith
  rw [div_le_iff₀ (by norm_num)]
  by_cases h : 4 ≤ t
  · obtain ⟨d,l,c,_,m⟩ := near h
    rcases le_total N (labels d).card with z|z
    · obtain ⟨x,rep⟩ := r.1 _ l
      have y := sparse_part a b t h eq l c z rep
      linarith [show profile N t ≤ (N:ℝ) from min_le_left ..,Nat.cast_nonneg (α := ℝ) N]
    obtain ⟨F,s,cl⟩ := r.2.1
    have y := dense_part a b t h eq l c z s cl
    have e : Real.log t ≤ lg t :=
      (le_div_iff₀ (Real.log_pos (by norm_num))).mpr
        (mul_le_of_le_one_right (Real.log_nonneg T) (by linarith [Real.log_two_lt_d9]))
    linarith only [v,m,y,mul_le_mul_of_nonneg_left e p.le]
  have y := at_least_one a b u r
  have g := Real.log_le_sub_one_of_pos p
  nlinarith [mul_le_mul_of_nonneg_left g p.le]

end
end EpsNets3D.Transversals.Grid
