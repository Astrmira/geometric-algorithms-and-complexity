module

public import EpsNetsAnalysis.Transversals.Torus.Vectors

@[expose] public section

namespace EpsNets3D.Transversals.Torus
noncomputable section
open scoped Classical
open Finset


open Nav Hyp
variable {m r k l : ℕ} {x y a b c d A B : ℝ}

variable {i j : DualNode m}

theorem inner_pair (a b x y c d : ℝ) :
    inner ℝ (pair a b x y) (pair a b c d) = a^2*chord x c+b^2*chord y d := by
  rw [inner_sum]
  simp [pair,Fin.sum_univ_succ,chord]
  ring

theorem self_chord (x : ℝ) : chord x x = 1 := by
  unfold chord
  rw [←pow_two,←pow_two]
  exact circR_unit x

theorem magnitude (i : DualNode m) : ‖normal i‖^2 = ax i ^2 + ay i ^2 := by
  rw [←real_inner_self_eq_norm_sq,normal_pair,inner_pair,self_chord,self_chord,mul_one,mul_one]

theorem large (i : DualNode m) : 127/100 < ‖normal i‖^2 := by
  rw [magnitude]
  exact energy_gt _ _

theorem exterior (i : DualNode m) : 1 < ‖normal i‖ := by
  nlinarith [norm_nonneg (normal i),large i]

theorem dense_level (e : i.1=j.1) :
    ‖normal j‖^2+1 < 2*inner ℝ (normal i) (normal j) := by
  have g : ax i=ax j := by rw [ax,ax,e]
  have h : ay i=ay j := by rw [ay,ay,e]
  have a : 49/50 ≤ chord (baseX i) (baseX j) :=
    chord_near (t40R_bounds ..) (t40R_bounds ..)
  have b : 49/50 ≤ chord (baseY i) (baseY j) :=
    chord_near (t40R_bounds ..) (t40R_bounds ..)
  have t := large j
  rw [magnitude] at t
  rw [magnitude,normal_pair,normal_pair,g,h,inner_pair]
  linarith [mul_le_mul_of_nonneg_left a (sq_nonneg (ax j)),
    mul_le_mul_of_nonneg_left b (sq_nonneg (ay j))]

def Level (i j : DualNode m) := i.1=j.1

theorem count (j : DualNode m) : (univ.filter fun i => Level i j).card = 4^m := by
  have e : (univ.filter fun i => Level i j) =
      (univ : Finset (Fin m → Fin 4)).image (fun f => (j.1,f)) := by
    ext ⟨k,f⟩
    simp [Level,eq_comm]
  rw [e,card_image_of_injective _ (by intro a b h;exact congrArg Prod.snd h),card_univ,
    Fintype.card_fun,Fintype.card_fin,Fintype.card_fin]

end
end EpsNets3D.Transversals.Torus
