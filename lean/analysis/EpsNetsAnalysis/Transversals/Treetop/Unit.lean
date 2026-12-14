module

public import EpsNetsAnalysis.Transversals.Treetop.Bend

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open Gauge

variable {H G : Gauge} {a b c d : ℕ} {u v w x y z p q : ℝ}

namespace Bend


theorem const3 (H : Gauge) : H.Up 3 1 :=
  up_pos (by norm_num) (by linarith only [H.large])

theorem const4 (H : Gauge) : H.Up 4 1 := up_pos (by norm_num) H.large

theorem const6 (H : Gauge) : H.Up 6 2 := by
  rw [Up,abs_of_pos (show (0:ℝ) < 6 by norm_num),hi]
  nlinarith [H.large]

theorem third (H : Gauge) : H.Up (3:ℝ)⁻¹ 0 :=
  (low_pos (by norm_num : (1:ℝ) ≤ 3)).inv

theorem sixth (H : Gauge) : H.Up (6:ℝ)⁻¹ 0 :=
  (low_pos (by norm_num : (1:ℝ) ≤ 6)).inv

theorem a_near (hu : Digit H u) (hv : Digit H v) :
    |A u v-2| ≤ H.lo 12 := by
  let U := H.cut 39
  have h := (U.two.ap.mul ((U.two.ap.mul hu.unit).add hv.unit)).mul (third U).ap
  have e : U.Ap (A u v) 2 10 := (h.more (by decide : _ ≤ 10)).eq (div_eq_mul_inv _ _).symm
    (by norm_num)
  exact e.trim (b:=12) (by change _ ≤ 39;decide)

theorem c_near (hu : Digit H u) (hv : Digit H v) :
    |C u v-1| ≤ H.lo 12 := by
  let U := H.cut 39
  have h := ((((const3 U).ap.mul hu.unit.sq).add
    ((U.two.ap.mul hu.unit).mul hv.unit)).add hv.unit.sq).mul (sixth U).ap
  have e : U.Ap (C u v) 1 10 := (h.more (by decide : _ ≤ 10)).eq (div_eq_mul_inv _ _).symm
    (by norm_num)
  exact e.trim (b:=12) (by change _ ≤ 39;decide)

theorem sum_near (hu : Digit H u) (hv : Digit H v) :
    (H.cut 39).Ap (sum u v) 6 8 := by
  have h := (hu.unit.sq.add ((((const4 (H.cut 39)).ap).mul hu.unit).mul hv.unit)).add hv.unit.sq
  exact (h.more (by decide : _ ≤ 8)).eq rfl (by norm_num)

theorem p_near (hu : Digit H u) (hv : Digit H v) :
    |P u v-1| ≤ H.lo 12 := by
  let U := H.cut 39
  have h := ((const3 U).ap.mul (hu.unit.add hv.unit)).div (sum_near hu hv)
    (low_pos (by norm_num : (1:ℝ) ≤ 6)) (by change 8+0+1 ≤ 39;decide)
  have e : U.Ap (P u v) 1 18 := (h.more (by decide : _ ≤ 18)).eq rfl (by norm_num)
  exact e.trim (b:=12) (by change _ ≤ 39;decide)

theorem q_near (hu : Digit H u) (hv : Digit H v) :
    |Q u v-1| ≤ H.lo 12 := by
  let U := H.cut 39
  have h := (const6 U).ap.div (sum_near hu hv)
    (low_pos (by norm_num : (1:ℝ) ≤ 6)) (by change 8+0+1 ≤ 39;decide)
  have e : U.Ap (Q u v) 1 18 := (h.more (by decide : _ ≤ 18)).eq rfl (by norm_num)
  exact e.trim (b:=12) (by change _ ≤ 39;decide)

end Bend

end
end EpsNets3D.Transversals.Treetop
