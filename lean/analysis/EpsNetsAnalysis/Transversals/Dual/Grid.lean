module

public import EpsNetsAnalysis.Transversals.Dual.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Dual
noncomputable section
open scoped Classical
open Finset


open TwoB TwoB.Upper
variable {E F : Ell} {p q r : Pt} {a b c u v w t : ℝ}

variable {i j : ℤ}

def grid (j : ℤ) (x : ℝ) := ⌊1024*x/stepSize j⌋
def key (j : ℤ) (p : Pt) := (grid j p.1,grid j (slope p))

theorem bounds (i : ℤ) (x : ℝ) :
    (grid i x : ℝ)*stepSize i ≤ 1024*x ∧
    1024*x < ((grid i x:ℝ)+1)*stepSize i :=
  ⟨(le_div_iff₀ (step_pos i)).mp (Int.floor_le _),
    (div_lt_iff₀ (step_pos i)).mp (Int.lt_floor_add_one _)⟩

theorem next_grid (i : ℤ) (x : ℝ) : grid (i+1) x = grid i x / 2 := by
  have e : stepSize (i+1) = stepSize i*2 := by
    rw [stepSize,stepSize,zpow_add₀ (by norm_num : (2:ℝ) ≠ 0),zpow_one]
  unfold grid
  rw [e,show 1024*x/(stepSize i*2)=1024*x/stepSize i/2 by ring]
  exact_mod_cast Int.floor_div_natCast (1024*x/stepSize i) 2

theorem coarsen {x y : ℝ} (u : i ≤ j) (e : grid i x = grid i y) : grid j x = grid j y := by
  obtain ⟨n,rfl⟩ := Int.le.dest u
  clear u
  induction n with
  | zero => simpa using e
  | succ n h => rw [Nat.cast_succ,←add_assoc,next_grid,next_grid,h]

theorem key_up (u : i ≤ j) (e : key i p = key i q) : key j p = key j q :=
  Prod.ext (coarsen u (congrArg Prod.fst e)) (coarsen u (congrArg Prod.snd e))

theorem close {x y : ℝ} (h : grid j x = grid j y) :
    1024*|x-y| < stepSize j := by
  obtain ⟨u,v⟩ := bounds j x
  obtain ⟨w,t⟩ := bounds j y
  rw [h] at u v
  rw [mul_comm,←lt_div_iff₀ (by norm_num : (0:ℝ)<1024),abs_lt]
  constructor <;> linarith

theorem tiny (h : key j p = key j q) :
    1024*|p.1-q.1| < stepSize j ∧ 1024*|p.2-q.2| < 17*stepSize j := by
  have a := close (show grid j p.1 = grid j q.1 from congrArg Prod.fst h)
  have b := close (show grid j (slope p) = grid j (slope q) from congrArg Prod.snd h)
  unfold slope at b
  refine ⟨a,?_⟩
  rw [mul_comm,←lt_div_iff₀ (by norm_num : (0:ℝ)<1024),abs_lt]
  constructor <;> linarith [le_abs_self (p.1-q.1),neg_le_abs (p.1-q.1),
    le_abs_self (p.2-16*p.1-(q.2-16*q.1)),neg_le_abs (p.2-16*p.1-(q.2-16*q.1))]

theorem grid_mono (j : ℤ) : Monotone (grid j) :=
  fun _ _ h => Int.floor_mono (div_le_div_of_nonneg_right
    (mul_le_mul_of_nonneg_left h (by norm_num)) (step_pos j).le)

end
end EpsNets3D.Transversals.Dual
