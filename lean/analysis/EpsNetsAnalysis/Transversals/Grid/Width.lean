module

public import EpsNetsAnalysis.Transversals.Grid.Real

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

def slack (n : ℝ) := lg n - lg (lg n) - 3
def width (N : ℕ) := ⌈2*(N:ℝ)/slack N⌉₊

theorem slack_pos {n : ℝ} (h : 64 ≤ n) : 0 < slack n := by
  have l := lg_mono (by norm_num : 0 < (2:ℝ)^6) (by norm_num;exact h : (2:ℝ)^6 ≤ n)
  rw [lg_pow] at l
  push_cast at l
  have p : 0 < lg n := by linarith
  have e : Real.log 6 < 3*Real.log 2 := by
    have t := Real.log_lt_log (by norm_num : 0 < (6:ℝ)) (by norm_num : (6:ℝ) < 2^3)
    rw [Real.log_pow] at t
    simpa using t
  have a := Real.log_le_sub_one_of_pos (show 0 < lg n/6 by positivity)
  rw [Real.log_div p.ne' (by norm_num)] at a
  have g : lg (lg n) < lg n-3 := by
    unfold lg at a l ⊢
    rw [div_lt_iff₀ (Real.log_pos (by norm_num))]
    linarith [mul_nonneg (sub_nonneg.mpr l) (sub_nonneg.mpr Real.log_two_gt_d9.le)]
  unfold slack
  linarith

theorem width_min {N : ℕ} (h : 64 ≤ N) :
    1 ≤ width N ∧ 4*(N:ℝ) ≤ (2*width N:ℝ)*(lg (2*width N)-1) := by
  have a : 64 ≤ (N:ℝ) := by exact_mod_cast h
  have p : 0 < (N:ℝ) := by linarith
  have b := slack_pos a
  have l := log_four (show 4 ≤ (N:ℝ) by linarith)
  have c : 0 < lg N := by linarith
  have r : 1 ≤ width N := Nat.ceil_pos.mpr (by positivity)
  have u : 2*(N:ℝ) ≤ width N * slack N := (div_le_iff₀ b).mp (Nat.le_ceil _)
  have v : slack N ≤ lg N := by
    unfold slack
    have e : 0 ≤ lg (lg N) := div_nonneg (Real.log_nonneg (by linarith))
      (Real.log_pos (by norm_num)).le
    linarith
  have w : 4*(N:ℝ)/lg N ≤ 2*(width N:ℝ) := by
    rw [div_le_iff₀ c]
    linarith [mul_le_mul_of_nonneg_left v (Nat.cast_nonneg (width N) : (0:ℝ) ≤ width N)]
  have x : lg (4*(N:ℝ)/lg N) = 2+lg N-lg (lg N) := by
    rw [lg,Real.log_div (by positivity) c.ne',Real.log_mul (by norm_num) p.ne',Real.log_four_eq,
      sub_div,add_div,mul_div_cancel_right₀ _ (Real.log_pos (by norm_num)).ne']
    rfl
  have y := lg_mono (by positivity) w
  have low : slack N ≤ lg (2*width N)-1 := by unfold slack;linarith
  exact ⟨r,by linarith [mul_le_mul_of_nonneg_left low (Nat.cast_nonneg (width N) : (0:ℝ) ≤ width N)]⟩

def positiveLevels (d q : ℕ) := (left d q).filter (fun r => 0 < r.1)

theorem drop_zero (d q : ℕ) : (left d q).card ≤ (positiveLevels d q).card + q := by
  have sub : left d q ⊆ positiveLevels d q ∪ (range q).image (fun x => (0,x,0)) := by
    rintro ⟨i,a,b⟩ m
    by_cases p : 0 < i
    · exact mem_union_left _ (mem_filter.mpr ⟨m,p⟩)
    have e : i = 0 := by omega
    subst i
    obtain ⟨u,v⟩ := mem_filter.mp m
    simp [fits] at v
    have y := (mem_labels.mp u).2.2
    simp at y
    subst b
    exact mem_union_right _ (mem_image_of_mem _ (mem_range.mpr (by omega : a < q)))
  exact (card_le_card sub).trans ((card_union_le ..).trans
    (Nat.add_le_add_left (card_image_le.trans (card_range q).le) _))

theorem enough {N : ℕ} (h : 64 ≤ N) (m : 2*width N ≤ 2^d) :
    N ≤ (positiveLevels d (width N)).card := by
  have a : ((left d (width N)).card:ℝ) ≤ (positiveLevels d (width N)).card + width N := by
    exact_mod_cast drop_zero d (width N)
  exact Nat.cast_le (α := ℝ) |>.mp (by linarith only [left_size m,a,(width_min h).2])

end
end EpsNets3D.Transversals.Grid
