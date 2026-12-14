module

public import EpsNetsAnalysis.Transversals.Remaining.MomPower

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Filter Topology
variable {f g : ℝ → ℝ} {z q : ℝ}

def cut0 (x : ℝ) := min 1 (max 0 (-x))
def rise0 (x : ℝ) := max 0 (x+1) + max 0 (x-1) + (-2)*max 0 x
def rise1 (x : ℝ) := (max 0 (x+1))^2/2 + (max 0 (x-1))^2/2 + (-2)*((max 0 x)^2/2)
def cubeArea (c x : ℝ) := c*(max 0 x)^2/2+(max 0 x)^3/3
def rise2 (c x : ℝ) := cubeArea (c-1) (x+1) + cubeArea (c+1) (x-1) + (-2)*cubeArea c x
def cubeMoment (c a b : ℝ) :=
  (c-1)*a^2/2+a^3/3+(c+1)*(1-b^2)/2-(1-b^3)/3

theorem rise_all (c x : ℝ) :
    0 ≤ rise0 x ∧ rise0 x = 1-cut0 x+cut0 (x-1)-1 ∧
    rise1 x = area (1-cut0 x) (cut0 (x-1)) ∧
    rise2 c x = cubeMoment c (1-cut0 x) (cut0 (x-1)) := by
  unfold rise0 rise1 rise2 cubeArea cut0 area cubeMoment
  have e : x ≤ -1 ∨ (-1 ≤ x ∧ x ≤ 0) ∨ (0 ≤ x ∧ x ≤ 1) ∨ 1 ≤ x := by grind
  rcases e with u|u|u|u
  · rw [max_eq_left (show x+1 ≤ 0 by linarith),max_eq_left (show x-1 ≤ 0 by linarith),
      max_eq_left (show x ≤ 0 by linarith),max_eq_right (show 0 ≤ -x by linarith),
      max_eq_right (show 0 ≤ -(x-1) by linarith),min_eq_left (show 1 ≤ -x by linarith),
      min_eq_left (show 1 ≤ -(x-1) by linarith)]
    exact ⟨by norm_num,by ring,by ring,by ring⟩
  · rw [max_eq_right (show 0 ≤ x+1 by linarith),max_eq_left (show x-1 ≤ 0 by linarith),
      max_eq_left u.2,max_eq_right (show 0 ≤ -x by linarith),
      max_eq_right (show 0 ≤ -(x-1) by linarith),min_eq_right (show -x ≤ 1 by linarith),
      min_eq_left (show 1 ≤ -(x-1) by linarith)]
    exact ⟨by linarith,by ring,by ring,by ring⟩
  · rw [max_eq_right (show 0 ≤ x+1 by linarith),max_eq_left (show x-1 ≤ 0 by linarith),
      max_eq_right u.1,max_eq_left (show -x ≤ 0 by linarith),
      max_eq_right (show 0 ≤ -(x-1) by linarith),min_eq_right zero_le_one,
      min_eq_right (show -(x-1) ≤ 1 by linarith)]
    exact ⟨by linarith,by ring,by ring,by ring⟩
  · rw [max_eq_right (show 0 ≤ x+1 by linarith),max_eq_right (show 0 ≤ x-1 by linarith),
      max_eq_right (show 0 ≤ x by linarith),max_eq_left (show -x ≤ 0 by linarith),
      max_eq_left (show -(x-1) ≤ 0 by linarith),min_eq_right zero_le_one]
    exact ⟨by linarith,by ring,by ring,by ring⟩

end
end EpsNets3D.Transversals.Records
