module

public import EpsNetsAnalysis.Transversals.Remaining.TentBand
public import EpsNetsAnalysis.Transversals.Remaining.TentBulk

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

variable {n j : ℕ}

theorem terminal_band (t : ℕ) (hn : 0 < n) (h : j ≤ n) :
    bulk t (band n j) = terminal t n j := by
  have c := (show (0:ℝ) < n by positivity)
  have l : (j:ℝ)/n ≤ 1 := (div_le_one c).mpr (by exact_mod_cast h)
  have r : 1-(j:ℝ)/n = ((n-j:ℕ):ℝ)/n := by
    rw [Nat.cast_sub h]
    field_simp
  rw [band,bulk_hinge t (by positivity) l,r]
  rfl

theorem bulk_add (t : ℕ) (c : Continuous f) (d : Continuous g) :
    bulk t (fun z => f z + g z) = bulk t f + bulk t g := by
  simp only [bulk,mul_add]
  exact zeroth_add ((density_ct _).mul c) ((density_ct _).mul d) 1

theorem bulk_scale (t : ℕ) (a : ℝ) (f : ℝ → ℝ) :
    bulk t (fun z => a * f z) = a * bulk t f := by
  unfold bulk
  simp only [mul_left_comm (density _ _) a,zeroth_scale]

theorem bulk_tent (t : ℕ) (h : j < n) :
    bulk t (canopy n j) = (n:ℝ)^2*(terminal t n (j-1)+terminal t n (j+1)-2*terminal t n j) := by
  have a : 0 < n := by omega
  rw [delta_form _ (fun _ _ => bulk_add t) (bulk_scale t),deltaForm,
    terminal_band t a (show j-1 ≤ n by omega),
    terminal_band t a (show j+1 ≤ n by omega),terminal_band t a h.le]
  ring

end
end EpsNets3D.Transversals.Records
