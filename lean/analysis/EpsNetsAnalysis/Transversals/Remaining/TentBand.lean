module

public import EpsNetsAnalysis.Transversals.Remaining.TentHinge
public import EpsNetsAnalysis.Transversals.Remaining.MomBeta

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def band (n j : ℕ) := hinge ((j:ℝ)/n)

def canopy (n j : ℕ) (z : ℝ) :=
  (n:ℝ)^2 * (band n (j-1) z + band n (j+1) z + (-2)*band n j z)

theorem band_ct (n j : ℕ) : Continuous (band n j) := hinge_ct _
theorem canopy_ct (n j : ℕ) : Continuous (canopy n j) := by unfold canopy band hinge;fun_prop

def deltaForm (F : (ℝ → ℝ) → ℝ) (n j : ℕ) :=
  (n:ℝ)^2 * (F (band n (j-1)) + F (band n (j+1)) + (-2)*F (band n j))

theorem delta_form (F : (ℝ → ℝ) → ℝ)
    (a : ∀ f g, Continuous f → Continuous g → F (fun x => f x+g x) = F f + F g)
    (r : ∀ c f, F (fun x => c*f x) = c*F f) (n j : ℕ) :
    F (canopy n j) = deltaForm F n j := by
  unfold canopy deltaForm
  rw [r,a (fun z => band n (j-1) z + band n (j+1) z) (fun z => -2*band n j z) ((band_ct _ _).add (band_ct _ _)) (continuous_const.mul (band_ct _ _)),
    a _ _ (band_ct _ _) (band_ct _ _),r]

theorem band_eq {n : ℕ} (pos : 0 < n) (j : ℕ) (z : ℝ) :
    band n j z = max 0 (n*z-j)/n := by
  have p : 0 < (n:ℝ) := by exact_mod_cast pos
  rw [band,hinge,← max_div_div_right p.le,zero_div]
  congr 1
  field_simp

theorem band_zeroth {n : ℕ} (pos : 0 < n) (j : ℕ) (l : 0 ≤ z) :
    zeroth (band n j) z = ((max 0 (n*z-j))^2/2) / (n:ℝ)^2 := by
  have e := zeroth_hinge (a:=(j:ℝ)/n) (by positivity) l
  change zeroth (band n j) z = (band n j z)^2/2 at e
  rw [e,band_eq pos]
  ring

theorem band_first {n : ℕ} (pos : 0 < n) (j : ℕ) (l : 0 ≤ z) :
    first (band n j) z =
      ((j:ℝ)*(max 0 (n*z-j))^2/2 + (max 0 (n*z-j))^3/3) / (n:ℝ)^3 := by
  have e := first_hinge (a:=(j:ℝ)/n) (by positivity) l
  change first (band n j) z = ((j:ℝ)/n)*(band n j z)^2/2+(band n j z)^3/3 at e
  rw [e,band_eq pos]
  ring

end
end EpsNets3D.Transversals.Records
