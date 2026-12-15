module

public import EpsNetsAnalysis.Transversals.Curvature.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Scroll
noncomputable section
open scoped Classical
open Finset Filter Topology

variable {A B C x r : ℝ} {f : ℝ → ℝ}

def kernel (A B C x r : ℝ) := A+B*(x+r)+C*x*r
def diag (A B C x : ℝ) := kernel A B C x x

theorem wedge (a b c d e g x r : ℝ) :
    (a+b*x+c*x^2)*(d+e*r+g*r^2)-(a+b*r+c*r^2)*(d+e*x+g*x^2) =
    (x-r)*kernel (b*d-a*e) (c*d-a*g) (c*e-b*g) x r := by
  unfold kernel
  ring

theorem diag_derivative (A B C x : ℝ) :
    HasDerivAt (diag A B C) (2*B+2*C*x) x := by
  have h := hasDerivAt_id' x
  convert! ((h.add h).const_mul B).const_add A |>.add ((h.const_mul C).mul h) using 1
  ring

theorem kernel_derivative (A B C x r : ℝ) :
    HasDerivAt (fun t => kernel A B C t r) (B+C*r) x := by
  have h := hasDerivAt_id' x
  convert! ((((h.add_const r).const_mul B).const_add A).add ((h.const_mul C).mul_const r)) using 1
  ring

theorem product_derivative {u : ℝ} (hd : HasDerivAt f u x) :
    HasDerivAt (fun t => kernel A B C t r*f t)
      ((B+C*r)*f x+kernel A B C x r*u) x := (kernel_derivative _ _ _ _ _).mul hd

theorem curvature {p : ℝ → ℝ} {u : ℝ}
    (h : ∀ᶠ t in 𝓝 x, HasDerivAt f (p t) t) (hp : HasDerivAt p u x) (hd : 0 < diag A B C x) :
    deriv (deriv fun t => kernel A B C t r*f t) x =
    kernel A B C x r / diag A B C x * deriv (fun t => diag A B C t*p t) x +
      2*(B^2-A*C)*(x-r) / diag A B C x * p x := by
  have he : deriv (fun t => kernel A B C t r*f t) =ᶠ[𝓝 x]
      fun x => (B+C*r)*f x+kernel A B C x r*p x :=
    h.mono fun _ hu => (product_derivative hu).deriv
  erw [he.deriv_eq,((h.self_of_nhds.const_mul (B+C*r)).add
    (product_derivative (A := A) (r := r) (B := B) (C := C) hp)).deriv,
    ((diag_derivative A B C x).mul hp).deriv]
  field_simp
  unfold diag kernel
  ring

-- 若曲率项同号，清除变分母后的二阶导数不改变符号。
theorem aligned {u v : ℝ} (hd : 0 < diag A B C x) (hk : 0 ≤ kernel A B C x r)
    (hu : 0 ≤ u) (hv : 0 ≤ (B^2-A*C)*(x-r)*v) :
    0 ≤ kernel A B C x r/diag A B C x*u + 2*(B^2-A*C)*(x-r)/diag A B C x*v := by
  refine add_nonneg (by positivity) ?_
  rw [show 2*(B^2-A*C)*(x-r)/diag A B C x*v =
    2*((B^2-A*C)*(x-r)*v)/diag A B C x by ring]
  positivity

end
end EpsNets3D.Transversals.Scroll
