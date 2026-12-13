module

public import EpsNetsAnalysis.Transversals.Cluster.Normals

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}

variable {P : Particle m → Site} {V : Disk m → Circle}

def diff (u v : Space 3) := 2*inner ℝ u v-‖u‖^2

theorem diff_cont {f g : ℝ → Space 3} (a : ContinuousAt f 0) (b : ContinuousAt g 0) :
    ContinuousAt (fun t => diff (f t) (g t)) 0 :=
  (continuousAt_const.mul (a.inner b)).sub (a.norm.pow 2)

theorem polarity (u v : Space 3) (h : u ≠ 0) :
    diff (pole u) v = (2*inner ℝ u v-1)/‖u‖^2 := by
  have t := norm_pos_iff.mpr h
  rw [diff,pole,real_inner_smul_left,norm_smul,Real.norm_eq_abs,abs_of_nonneg (by positivity)]
  field_simp

theorem direct (l : 0 < s) (b : 0 < G.A-δ*G.E) (w : Site) :
    2*inner ℝ (primal s δ w) (image s δ G)-1 = δ*power G w / (G.A-δ*G.E) := by
  rw [primal,image,real_inner_smul_right,raw,pairing,power]
  field_simp
  ring

theorem primal_cont (w : Site) (s : ℝ) : ContinuousAt (fun δ => primal s δ w) 0 := by
  let g (δ : ℝ) : Fin 3 → ℝ := ![1+δ*(w.x^2+w.y^2),δ*s*w.x,δ*w.y]
  have h : ContinuousAt g 0 := by
    apply continuousAt_pi.mpr
    intro i
    fin_cases i <;> simp [g] <;> fun_prop
  exact (PiLp.continuous_toLp 2 _).continuousAt.comp h

theorem pole_cont (w : Site) (s : ℝ) :
    ContinuousAt (fun δ => pole (primal s δ w)) 0 :=
  (((primal_cont w s).norm.pow 2).inv₀
    (pow_ne_zero 2 (norm_ne_zero_iff.mpr (primal_ne s le_rfl w)))).smul (primal_cont w s)

theorem image_cont (l : 0 < s) (h : 0 < G.A) :
    ContinuousAt (fun δ => image s δ G) 0 := by
  have k : 2*s*(G.A-0*G.E) ≠ 0 := by rw [zero_mul,sub_zero];positivity
  unfold image
  fun_prop (disch := exact k)

theorem self_limit : 0 < diff (pole base) (pole base) := by
  have v : base ≠ 0 := by intro e;have := base_norm;rw [e,norm_zero] at this;norm_num at this
  exact sub_pos.mpr (edge_self (pole_ne v))

theorem back (l : 0 < s) (h : 0 < G.A) (z : (2*s*G.A)^2 < ‖raw s G‖^2) :
    diff (image s 0 G) (pole base) < 0 := by
  have k : pole base = base := by rw [pole,base_norm,inv_one,one_smul]
  have t : inner ℝ (raw s G) base = s*G.A := by rw [raw,base,pairing];ring
  rw [diff,k,image,zero_mul,sub_zero,real_inner_smul_left,t,norm_smul,Real.norm_eq_abs,
    abs_of_nonneg (by positivity)]
  field_simp
  linarith

theorem opposite (l : 0 < s) (h : 0 < G.A) (g : 0 < H.A) (z : inner ℝ (raw s G) (raw s H)<0) :
    diff (image s 0 G) (image s 0 H) < 0 := by
  have k : inner ℝ (image s 0 G) (image s 0 H) < 0 := by
    rw [image,image,zero_mul,zero_mul,sub_zero,sub_zero,real_inner_smul_left,real_inner_smul_right]
    exact mul_neg_of_pos_of_neg (by positivity) (mul_neg_of_pos_of_neg (by positivity) z)
  unfold diff
  linarith [sq_nonneg ‖image s 0 G‖]

end
end EpsNets3D.Transversals.Cluster
