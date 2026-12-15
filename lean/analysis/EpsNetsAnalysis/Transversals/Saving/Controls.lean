module

public import EpsNetsAnalysis.Transversals.Saving.Height
public import EpsNetsAnalysis.Transversals.Saving.Steps

@[expose] public section

namespace EpsNets3D.Transversals.Saving
noncomputable section
open scoped Classical
open Finset

open Real Filter PowerSlice
variable {z L N b n : ℕ} {A C w : ℝ}


def weight (b : ℕ) := Turns.load b*2*2*2*3*4*3

theorem load_one (e : 0 < b) : 1 ≤ Turns.load b := by
  have v : (1:ℝ) ≤ b := by exact_mod_cast e
  unfold Turns.load
  exact one_le_mul_of_one_le_of_one_le
    (one_le_mul_of_one_le_of_one_le (one_le_mul_of_one_le_of_one_le
      (one_le_mul_of_one_le_of_one_le (Turns.tiles_one _) (by norm_num)) (by norm_num))
        (one_le_mul_of_one_le_of_one_le v v)) (by norm_num)

theorem Size.fit (e : Size z L) (p : 0 < b) (a : 0 < n) (u : block z ∣ L)
    (s : weight b ≤ z) (t : log N ≤ L) (c : N < 2^L)
    (d : (CurveOrder.length n:ℝ)+2 ≤ z) (g : (Rim.depth n:ℝ) ≤ z) :
    Fit (scale z L) n N (Turns.load b) := by
  have v := Nat.cast_pos.mp e.nz
  have m : 0 < weight b := by unfold weight;linarith only [load_one p]
  exact ⟨a,c.le,e.regime u m s t,load_one p,e.slack d,pow_pos e.nz _,
    pow_pos e.nz _,e.cmp (by decide),Nat.succ_pos _,layers (by positivity : 0 < z^2) _,
    by change 0 ≤ 4*L/(z:ℝ)^2;positivity,e.early,e.border g,by change 0 ≤ (z:ℝ)^401;positivity⟩

def width (C : ℝ) := 2*(max C 1+1)

theorem width_one (C : ℝ) : 1 ≤ width C := by unfold width;linarith [le_max_right C 1]

theorem covers (s : 1 ≤ log N) (p : 0 < N) (l : width C*log N < (L:ℝ)) :
    N < 2^L ∧ (N:ℝ)^C < (2:ℝ)^L := by
  have h : 0 ≤ log N := by linarith
  have y := mul_le_mul_of_nonneg_left (show 1/2 ≤ log 2 by linarith [log_two_gt_d9])
    (Nat.cast_nonneg (α:=ℝ) L)
  have u := mul_le_mul_of_nonneg_right (le_max_left C 1) h
  have v := mul_le_mul_of_nonneg_right (le_max_right C 1) h
  unfold width at l
  have d : (N:ℝ) < (2:ℝ)^L := by
    rw [←log_lt_log_iff (by positivity) (by positivity),log_pow]
    linarith only [l,h,v,y]
  refine ⟨by exact_mod_cast d,?_⟩
  rw [←log_lt_log_iff (by positivity) (by positivity),log_rpow (by positivity),log_pow]
  linarith only [l,u,h,y]

def grid (C : ℝ) (N : ℕ) := height (width C) N (unit N)

theorem controls (p : 0 < b) (a : Vander.Thick b n) (C : ℝ) :
    ∀ᶠ N : ℕ in atTop,Turns.Controls (scale (unit N) (grid C N)) b n N
      (fan (unit N) (grid C N)) (unit N) (price (unit N) (grid C N)) ∧
      (N:ℝ)^C < (2:ℝ)^(grid C N) ∧ (CurveOrder.length n:ℝ)+2 ≤ unit N := by
  filter_upwards [sizes (width_one C),grows (weight b),grows ((CurveOrder.length n:ℝ)+2),
    grows (Rim.depth n),eventually_gt_atTop 0,
    Switch.large_log.eventually (eventually_ge_atTop 1)] with N f r t d g j
  obtain ⟨e,l,_⟩ := f
  obtain ⟨q,y⟩ := covers j g l
  have u : block (unit N) ∣ grid C N := dvd_mul_left _ _
  have v := (le_mul_of_one_le_left (by linarith : 0 ≤ log N) (width_one C)).trans l.le
  exact ⟨⟨a,p,e.fit p a.pos u r v q t d,q,by unfold price;positivity,e.fan_cost.1,
    by unfold fan;positivity,e.reach q,e.fan_cost.2⟩,y,t⟩

end
end EpsNets3D.Transversals.Saving
