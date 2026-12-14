module

public import EpsNetsAnalysis.Transversals.Vander.Compare
public import EpsNetsAnalysis.Transversals.Rim.Offset

@[expose] public section

namespace EpsNets3D.Transversals.Vander
noncomputable section
open scoped Classical
open Finset

open Real Polynomial
variable {b k n i j : ℕ} {P Q : ℝ[X]} {x y z t u v a d s : ℝ}

def cut (P Q : ℝ[X]) (i j : ℕ) := ⌊shift P Q i j/log 2⌋
def pace (n i j : ℕ) := slope i j/(128*n*log 2)
def warp (n i j : ℕ) (x : ℝ) := -pace n i j*log x

structure Thick (b n : ℕ) : Prop where
  pos : 0 < n
  pad : b ≤ n
  slack : 2*log (bound b)+log 2 < n*log 2

theorem log_two : 0 < log 2 := log_pos (by norm_num)

theorem thicken (b : ℕ) : ∃ n,Thick b n := by
  obtain ⟨n,t⟩ := exists_nat_gt ((2*log (bound b)+log 2)/log 2)
  refine ⟨n+b+1,by omega,by omega,(div_lt_iff₀ log_two).mp (t.trans_le ?_)⟩
  exact_mod_cast (show n ≤ n+b+1 by omega)

theorem pace_pos (s : 0 < slope i j) (e : 0 < n) : 0 < pace n i j :=
  div_pos s (mul_pos (by positivity) log_two)

theorem warp_anti (s : 0 < slope i j) (e : 0 < n)
    (u : 0 < x) (r : x < y) : warp n i j y < warp n i j x :=
  mul_lt_mul_of_neg_left (log_lt_log u r) (neg_neg_of_pos (pace_pos s e))

theorem height (e : 0 < n) (i j : ℕ) (x : ℝ) :
    128*n*warp n i j x= -(slope i j*log x)/log 2 := by
  have := log_two
  unfold warp pace
  field_simp

theorem brackets (e : 0 < n) (P Q : ℝ[X]) (i j : ℕ) (x : ℝ) :
    let l := Shell.index n (cut P Q i j) (warp n i j x)
    line P Q i j (log x)-log 2 < l*log 2 ∧
    l*log 2 < line P Q i j (log x)+log 2 := by
  let r := shift P Q i j
  let t := -(slope i j*log x)
  have a := (le_div_iff₀ log_two).mp (Int.floor_le (r/log 2))
  have b := (div_lt_iff₀ log_two).mp (Int.lt_floor_add_one (r/log 2))
  have c := (le_div_iff₀ log_two).mp (Int.floor_le (t/log 2))
  have d := (div_lt_iff₀ log_two).mp (Int.lt_floor_add_one (t/log 2))
  dsimp only [Shell.index,cut,Shell.height,line]
  rw [height e,Int.cast_sub]
  unfold r at a b
  unfold t at c d
  constructor <;> linarith only [a,b,c,d]

theorem scale_log (l : ℤ) : log (Ladder.step l)=l*log 2 := by
  exact log_zpow _ _

end
end EpsNets3D.Transversals.Vander
