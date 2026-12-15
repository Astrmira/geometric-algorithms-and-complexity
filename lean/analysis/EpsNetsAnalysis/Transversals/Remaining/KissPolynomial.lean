module

public import EpsNetsAnalysis.Transversals.Progress.Cube

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

def f (x : ℝ) :=
  (-144 + 8011*x - 142560*x^2 - 629420*x^3 + 558320*x^4 +
    3512754*x^5 - 4967820*x^7 + 2345915*x^9)/128

theorem f_one : f 1 = 5352 := by norm_num [f]

-- 每个闭区间直接用两端的非负距离作齐次展开。
set_option maxHeartbeats 2400000

theorem piece01 (x : ℝ) (lo : -500/1000 ≤ x) (hi : x ≤ -24/1000) :
    f (-x) ≤ 0 := by
  let L := -24/1000 - x
  let R := x - -500/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 87505345154276108416 * ((0) - f (-x)) =
      9082257747650146484375*L^9 +
      80339889645576477050781250*R^1*L^8 +
      452070476837158203125000000*R^2*L^7 +
      1002783876248779296875000000*R^3*L^6 +
      1109432873776171875000000000*R^4*L^5 +
      650703475965923625000000000*R^5*L^4 +
      194044318619383400000000000*R^6*L^3 +
      23487446229329914880000000*R^7*L^2 +
      177258442900015575040000*R^8*L^1 +
      23072638889280328826880*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 87505345154276108416 * ((0) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece02 (x : ℝ) (lo : -24/1000 ≤ x) (hi : x ≤ 405/1000) :
    f (-x) ≤ 0 := by
  let L := 405/1000 - x
  let R := x - -24/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 20999277108928421054953344 * ((0) - f (-x)) =
      14112825647646839213318471680*L^9 +
      143771555477408068920777113600*R^1*L^8 +
      12019765408138592958998904832000*R^2*L^7 +
      66674830396125582690080522240000*R^3*L^6 +
      142871143336323889794968780800000*R^4*L^5 +
      143362933889409857557581824000000*R^5*L^4 +
      66139383985652509660204480000000*R^6*L^3 +
      11342032791252922018217600000000*R^7*L^2 +
      101936642545351191826140625000*R^8*L^1 +
      7636996971843679779111328125*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 20999277108928421054953344 * ((0) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece03 (x : ℝ) (lo : 405/1000 ≤ x) (hi : x ≤ 710/1000) :
    f (-x) ≤ 0 := by
  let L := 710/1000 - x
  let R := x - 405/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 1496850699882770048 * ((0) - f (-x)) =
      11730427348751892140715*L^9 +
      69314509944542827820170*R^1*L^8 +
      8518305226823967166195760*R^2*L^7 +
      64767656694770746044162080*R^3*L^6 +
      204262053939222055563655840*R^4*L^5 +
      336931645160887336386418880*R^5*L^4 +
      304805364734016654486685440*R^6*L^3 +
      142414688263451360153848320*R^7*L^2 +
      26584191572159048267170560*R^8*L^1 +
      25774743247862967482880*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 1496850699882770048 * ((0) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece11 (x : ℝ) (lo : 710/1000 ≤ x) (hi : x ≤ 996/1000) :
    f (-x) ≤ 1147 := by
  let L := 996/1000 - x
  let R := x - 710/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 3200621415779366111104 * ((1147) - f (-x)) =
      286848322842589809293681640625*L^9 +
      2487371427313356184657746093750*R^1*L^8 +
      9339880031720405003327981250000*R^2*L^7 +
      19670457338620288768912117500000*R^3*L^6 +
      25074521172855485769652839500000*R^4*L^5 +
      19335740901890079380760800200000*R^5*L^4 +
      8357634171558710521793835680000*R^6*L^3 +
      1575924812508701324327598272000*R^7*L^2 +
      11535780061529200448857196800*R^8*L^1 +
      983657970268068137452971520*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 3200621415779366111104 * ((1147) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece12 (x : ℝ) (lo : 996/1000 ≤ x) (hi : x ≤ 1000/1000) :
    f (-x) ≤ 1147 := by
  let L := 1000/1000 - x
  let R := x - 996/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 128 * ((1147) - f (-x)) =
      1921206973179820580962835*L^9 +
      17217576637302919013308750*R^1*L^8 +
      69157512210559256555000000*R^2*L^7 +
      163404828180288408125000000*R^3*L^6 +
      250233557427836625000000000*R^4*L^5 +
      257450006559609375000000000*R^5*L^4 +
      177850994140625000000000000*R^6*L^3 +
      79495156250000000000000000*R^7*L^2 +
      20845703125000000000000000*R^8*L^1 +
      2441406250000000000000000*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 128 * ((1147) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece21 (x : ℝ) (lo : 710/1000 ≤ x) (hi : x ≤ 916/1000) :
    f (-x) ≤ 8431*(x-71/100)^2+2338*(x-71/100) := by
  let L := 916/1000 - x
  let R := x - 710/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 167010967530143306624 * ((8431*(x-71/100)^2+2338*(x-71/100)) - f (-x)) =
      98322842589809293681640625*L^9 +
      53395833822433694863449218750*R^1*L^8 +
      392423003157815518702231250000*R^2*L^7 +
      1201258509084758483007667500000*R^3*L^6 +
      1955036382345073201068799500000*R^4*L^5 +
      1784654060514491095012620200000*R^5*L^4 +
      867366798507161865135397280000*R^6*L^3 +
      176157793543045510560521152000*R^7*L^2 +
      616266228395878636251244800*R^8*L^1 +
      77637003291032174408773120*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 167010967530143306624 * ((8431*(x-71/100)^2+2338*(x-71/100)) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem piece22 (x : ℝ) (lo : 916/1000 ≤ x) (hi : x ≤ 1000/1000) :
    f (-x) ≤ 8431*(x-71/100)^2+2338*(x-71/100) := by
  let L := 1000/1000 - x
  let R := x - 916/1000
  have l : 0 ≤ L := sub_nonneg.mpr hi
  have r : 0 ≤ R := sub_nonneg.mpr lo
  have e : 101667845962368 * ((8431*(x-71/100)^2+2338*(x-71/100)) - f (-x)) =
      151634772052797215642135*L^9 +
      1430391150299038320708750*R^1*L^8 +
      62498767436821648755000000*R^2*L^7 +
      457188714823716133125000000*R^3*L^6 +
      1505425673245811625000000000*R^4*L^5 +
      2777712543609609375000000000*R^5*L^4 +
      3080435736328125000000000000*R^6*L^3 +
      2049347390625000000000000000*R^7*L^2 +
      756828896484375000000000000*R^8*L^1 +
      119661669921875000000000000*R^9 := by
    unfold f L R
    ring
  have b : 0 ≤ 101667845962368 * ((8431*(x-71/100)^2+2338*(x-71/100)) - f (-x)) := by rw [e];positivity
  exact sub_nonneg.mp (nonneg_of_mul_nonneg_right b (by norm_num))

theorem nonpos {x : ℝ} (lo : -(1/2) ≤ x) (hi : x ≤ 71/100) : f (-x) ≤ 0 := by
  rcases le_total x (-24/1000) with e|e
  · exact piece01 x (by linarith) e
  rcases le_total x (405/1000) with b|b
  · exact piece02 x e b
  exact piece03 x b (by linarith)

theorem one {x : ℝ} (lo : 71/100 ≤ x) (hi : x ≤ 1) : f (-x) ≤ 1147 := by
  rcases le_total x (996/1000) with e|e
  · exact piece11 x (by linarith) e
  exact piece12 x e (by linarith)

theorem many {x : ℝ} (lo : 71/100 ≤ x) (hi : x ≤ 1) :
    f (-x) ≤ 8431*(x-71/100)^2+2338*(x-71/100) := by
  rcases le_total x (916/1000) with e|e
  · exact piece21 x (by linarith) e
  exact piece22 x e (by linarith)

end
end EpsNets3D.Transversals.Kissing
