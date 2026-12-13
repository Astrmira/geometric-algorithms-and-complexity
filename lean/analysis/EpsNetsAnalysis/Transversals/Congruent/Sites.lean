module

public import EpsNetsAnalysis.Transversals.Congruent.Margins

@[expose] public section

namespace EpsNets3D.Transversals.UnitBall
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {K d i s t : ℕ}

open Grid
variable {z : Cell} {r : Label}

abbrev Point := ℝ × ℝ × ℝ

def scale (t : ℝ) (p : Point) : Point := (t*p.1,t*p.2.1,t*p.2.2)

def sqDist (p q : Point) := (p.1-q.1)^2 + (p.2.1-q.2.1)^2 + (p.2.2-q.2.2)^2

def site (K d : ℕ) (r : Label) : Point :=
  let B := base K d
  let a := theta K d r.1
  let v := dir K d (corner d r).2
  let y := a^2/(2*(rad K d:ℝ))
  (bits B d (corner d r).1 + a*shiftX (gap K r.1), y*v.re, y*v.im)

def center (K d : ℕ) (z : Cell) : Point :=
  let R := (rad K d:ℝ)
  let v := dir K d z.2
  (bits (base K d) d z.1, R*v.re, R*v.im)

theorem dist_scale (p q : Point) (t : ℝ) :
    sqDist (scale t p) (scale t q) = t^2*sqDist p q := by
  simp only [scale,sqDist]
  ring

theorem norm_eq (v : ℂ) (u : ‖v‖ = 1) : v.re^2+v.im^2 = 1 := by
  rw [sq,sq,←Complex.normSq_apply,←Complex.sq_norm,u,one_pow]

theorem alignment {v w : ℂ} (a : ‖v‖ = 1) (b : ‖w‖ = 1) (r y : ℝ) :
    (y*w.re-r*v.re)^2+(y*w.im-r*v.im)^2 =
      y^2 + r^2 -2*r*y*(1-‖v-w‖^2/2) := by
  rw [Complex.sq_norm,Complex.normSq_apply,Complex.sub_re,Complex.sub_im]
  linarith only [congrArg (fun t => t*(r^2-r*y)) (norm_eq v a),
    congrArg (fun t => t*(y^2-r*y)) (norm_eq w b)]

theorem identity_aux {R a : ℝ} (p : 0 < R) (b : 0 < a) (x u h L : ℝ) :
    R^2 - ((u+a*shiftX h-x)^2 + ((a^2/(2*R))^2 + R^2 -
      2*R*(a^2/(2*R))*(1-L^2/2))) =
    a^2 * test h ((x-u)/a) L (a^2/(4*R^2)) := by
  unfold test
  field_simp
  ring

theorem identity (k : 1 ≤ K) (d : ℕ) (z : Cell) (r : Label) :
    (rad K d:ℝ)^2 - sqDist (site K d r) (center K d z) = theta K d r.1 ^ 2 * delta K d z r := by
  have h : ∀ t, ‖dir K d t‖ = 1 := fun _ => dir_unit ..
  simp only [site,center,sqDist,add_assoc]
  rw [alignment (h _) (h _)]
  exact identity_aux (rad_pos k d) (theta_pos k d r.1) _ _ _ _

theorem scaled_margin (k : 1 ≤ K) {l : ℝ} (p : 0 < l) (m : r ∈ labels d) (e : z ∈ cells d) :
    let F := (l*(rad K d:ℝ))^2 - sqDist (scale l (site K d r)) (scale l (center K d z))
    let c := (l*theta K d r.1*gap K r.1)^2/3
    (hit d z r → c < F) ∧ (¬hit d z r → F < -c) := by
  dsimp only
  rw [dist_scale,mul_pow l (rad K d:ℝ),←mul_sub,identity k]
  have u := theta_pos k d r.1
  have b : 0 < l^2 * theta K d r.1^2 := by positivity
  obtain ⟨f,g⟩ := sign k m e
  exact ⟨fun h => by linarith only [mul_lt_mul_of_pos_left (f h) b],
    fun h => by linarith only [mul_lt_mul_of_pos_left (g h) b]⟩

end
end EpsNets3D.Transversals.UnitBall
