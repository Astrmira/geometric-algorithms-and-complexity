module

public import EpsNetsAnalysis.Transversals.Saving.Order

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


variable {s d i j : ℕ} {F G : ℕ → ℕ → ℝ} {k : ℝ}
open CurveOrder

theorem Size.strip (e : Size z L) (h : i+j=4) {u : ℝ} (v : u ≤ (z:ℝ)^90) :
    (z:ℝ)^4*(u+4*L/(z:ℝ)^i) ≤ 5*(L*(z:ℝ)^j) := by
  have a : u*(z:ℝ)^i ≤ L := by
    apply le_trans (mul_le_mul_of_nonneg_right v (by positivity))
    rw [←pow_add]
    exact e.pad (by omega)
  have p := pow_pos e.nz i
  rw [show (z:ℝ)^4=(z:ℝ)^i*(z:ℝ)^j by rw [←pow_add,h]]
  have m : (z:ℝ)^i*(u+4*L/(z:ℝ)^i) ≤ 5*L := by
    rw [mul_add,mul_div_cancel₀ _ p.ne']
    linarith only [a]
  linarith only [mul_le_mul_of_nonneg_right m (show 0 ≤ (z:ℝ)^j by positivity)]

theorem flat (d s : ℕ) (p : 0 < w) (h : i+j=4) :
    Bound s j (fun z L => Service.flatFee d L ((z:ℝ)^4) w (4*L/(z:ℝ)^i)) := by
  have r := zero_lt_one.trans_le (Raffle.rate_one d 4)
  refine ⟨w*8*Raffle.repairRate d 4*5,by positivity,fun z L e _ => ?_⟩
  have a : (2:ℝ) ≤ (z:ℝ)^90 := by
    linarith only [e.big,le_self_pow₀ e.base (show 90 ≠ 0 by decide)]
  unfold Service.flatFee Octant.stripRate
  linarith only [mul_le_mul_of_nonneg_left (e.strip h a)
    (show 0 ≤ w*8*Raffle.repairRate d 4*L by positivity)]

theorem front (d n : ℕ) (p : 0 < w) :
    Bound (length n) 3 (fun z L => Fan.frontFee (scale z L) d n w (price z L)) := by
  have r := Occurrences.repair_pos d (length n)
  have a := Occurrences.factor_pos (length n)
  refine ⟨w*Occurrences.factor (length n)*Occurrences.repair d (length n)*5,
    by positivity,fun z L e h => ?_⟩
  have v := e.strip (show 1+3=4 from rfl) (e.overhead h)
  rw [pow_one] at v
  change (z:ℝ)^4*(L*Occurrences.chargeRate d (length n) L w (4*L/z)) ≤ _
  unfold Occurrences.chargeRate
  linarith only [mul_le_mul_of_nonneg_left v (show 0 ≤
    w*Occurrences.factor (length n)*Occurrences.repair d (length n)*L by positivity)]

theorem outer (d s : ℕ) (p : 0 < w) :
    Bound s 3 (fun z L => Service.flatFee d L ((z:ℝ)^4) w (price z L)) := by
  simpa only [price,pow_one] using flat d s p (show 1+3=4 from rfl)

end
end EpsNets3D.Transversals.Saving
