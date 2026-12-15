module

public import EpsNetsAnalysis.Transversals.Proof17.TailFormula

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}
variable {i : ℕ}

def link (i : ℕ) (z : ℝ) := high i * ((i:ℝ)+1-80*z) + high (i+1) * (80*z-i)

theorem bridge_val (i : ℕ) (x : ℝ) : (bridge i).val x = link i (((i:ℝ)+x)/80) := by
  rw [bridge,val_seg,link,high,high]
  ring

theorem local_proof (a : i < 160) (l : 0 ≤ x) (r : x ≤ 1) (p : 0 < ((i:ℝ)+x)/80) :
    target (((i:ℝ)+x)/80) ≤ link i (((i:ℝ)+x)/80) := by
  have b := coeff_bound a l r
  obtain ⟨u,v⟩ := cell_data l r i
  rw [difference,val_sub,val_add,val_mul,val_mul,val_mul,val_pow,val_direct,
    bridge_val,u,v,Nat.cast_ofNat,sub_nonpos] at b
  let z := ((i:ℝ)+x)/80
  have k : (direct 80 i).val x = z := by simp [val_direct,z]
  have t : z ≤ 2 := by
    have y : (i:ℝ)+1 ≤ 160 := by exact_mod_cast a
    unfold z;linarith
  have y := upper_exp (direct 80 i) (x:=x) (by rw [k];exact p.le) (by rwa [k])
  have w := lower_exp (direct 80 i) (x:=x) (by rw [k];exact p.le)
  rw [k] at y w
  have h : 0 ≤ link i z := by
    rw [← bridge_val,bridge,val_seg]
    exact div_nonneg (add_nonneg (mul_nonneg (by positivity) (sub_nonneg.mpr r))
      (by positivity)) (by norm_num)
  apply le_of_mul_le_mul_left _ (show 0 < z^3 by exact pow_pos p _)
  apply le_of_mul_le_mul_right _ (exp_pos (splitL*z))
  rw [formula p]
  exact (add_le_add_left (mul_le_mul_of_nonneg_right y (lead_nn p.le)) _).trans
    (b.trans (mul_le_mul_of_nonneg_left w (mul_nonneg (pow_pos p _).le h)))

theorem zero_proof : target 0 ≤ high 0 := by
  have k : level 0 = 65591945 := by decide +kernel
  have w : arm f0 0 = 0 := by simp [arm,zeroth]
  have u : bend f0 0 = 0 := by simp [bend,first,zeroth]
  norm_num [target,tailAt,crest,profileAt,w,u,high,k,startL]

end
end EpsNets3D.Transversals.Records.Large
