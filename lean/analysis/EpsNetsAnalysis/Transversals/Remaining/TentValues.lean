module

public import EpsNetsAnalysis.Transversals.Remaining.TentBand
public import EpsNetsAnalysis.Transversals.Remaining.TentScale

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

variable {n j : ℕ}

theorem canopy_values (hn : 0 < n) (hj : 0 < j) (l : 0 ≤ z) :
    0 ≤ canopy n j z ∧
    canopy n j z = height n (1-gate j (n*z)) (gate (j+1) (n*z)) ∧
    zeroth (canopy n j) z = area (1-gate j (n*z)) (gate (j+1) (n*z)) ∧
    first (canopy n j) z = moment n j (1-gate j (n*z)) (gate (j+1) (n*z)) := by
  have pos : (0:ℝ) < n := by positivity
  have v := rise_all (j:ℝ) (n*z-(j:ℝ))
  have e : (1:ℕ) ≤ j := hj
  have p0 : canopy n j z = (n:ℝ)*rise0 (n*z-(j:ℝ)) := by
    simp only [canopy,band_eq hn,Nat.cast_add,Nat.cast_one,Nat.cast_sub e,
      show n*z-((j:ℝ)+1) = n*z-j-1 by ring,show n*z-((j:ℝ)-1) = n*z-j+1 by ring,rise0]
    field_simp
  have p1 : zeroth (canopy n j) z = rise1 (n*z-(j:ℝ)) := by
    have a := delta_form (fun f => zeroth f z)
      (fun _ _ h c => zeroth_add h c z) (fun t f => zeroth_scale t f z) n j
    dsimp only [deltaForm] at a
    rw [a]
    simp only [band_zeroth hn _ l,Nat.cast_add,Nat.cast_one,Nat.cast_sub e,
      show n*z-((j:ℝ)+1) = n*z-j-1 by ring,show n*z-((j:ℝ)-1) = n*z-j+1 by ring,rise1]
    field_simp
  have p2 : first (canopy n j) z = rise2 j (n*z-(j:ℝ))/n := by
    have a := delta_form (fun f => first f z)
      (fun _ _ h c => first_add h c z) (fun t f => first_scale t f z) n j
    dsimp only [deltaForm] at a
    rw [a]
    simp only [band_first hn _ l,Nat.cast_add,Nat.cast_one,Nat.cast_sub e,
      show n*z-((j:ℝ)+1) = n*z-j-1 by ring,show n*z-((j:ℝ)-1) = n*z-j+1 by ring,rise2,cubeArea]
    field_simp
  rw [p0,p1,p2]
  have g : gate j (n*z) = cut0 (n*z-(j:ℝ)) := by simp [gate,cut0]
  have k : gate (j+1) (n*z) = cut0 (n*z-(j:ℝ)-1) := by
    simp only [gate,cut0,Nat.cast_add,Nat.cast_one,
      show -(n*z-(j:ℝ)-1) = (j:ℝ)+1-n*z by ring]
  rw [g,k,v.2.2.1,v.2.2.2]
  exact ⟨mul_nonneg pos.le v.1,congrArg ((n:ℝ)*·) v.2.1,rfl,rfl⟩

end
end EpsNets3D.Transversals.Records
