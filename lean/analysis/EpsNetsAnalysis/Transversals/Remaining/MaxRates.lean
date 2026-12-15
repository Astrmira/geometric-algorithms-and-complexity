module

public import EpsNetsAnalysis.Transversals.Remaining.SharedDraw

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J]
  {a : J → ℝ} {b : ℝ} {U : J → Finset I}

omit [Fintype I] in
theorem choose_rate (p : ∀ j, 0 ≤ a j) (_h : 0 < b) (U : J → Finset I) (i : I) :
    ∃ m : ℝ, 1 ≤ m ∧ (∀ j, i ∈ U j → a j ≤ m) ∧
      m^b ≤ 1+∑ j, if i ∈ U j then (a j)^b else 0 := by
  let T := univ.filter fun j => i ∈ U j
  let Z := insert 1 (T.image a)
  obtain ⟨m,c,w⟩ := exists_max_image Z id (insert_nonempty ..)
  have one : 1 ≤ m := w 1 (mem_insert_self ..)
  refine ⟨m,one,fun j z => w _ (mem_insert_of_mem (mem_image_of_mem a
    (mem_filter.mpr ⟨mem_univ _,z⟩))),?_⟩
  rw [← sum_filter]
  have n (j) (_ : j ∈ T) := rpow_nonneg (p j) b
  rcases mem_insert.mp c with e|e
  · rw [e,one_rpow]
    exact le_add_of_nonneg_right (sum_nonneg n)
  · obtain ⟨j,v,rfl⟩ := mem_image.mp e
    exact (single_le_sum n v).trans (le_add_of_nonneg_left zero_le_one)

theorem max_moment (p : ∀ j, 0 ≤ a j) (h : 0 < b) (U : J → Finset I) :
    ∃ M : I → ℝ, (∀ i, 1 ≤ M i) ∧ (∀ j, ∀ i ∈ U j, a j ≤ M i) ∧
      ∑ i,(M i)^b ≤ Fintype.card I + ∑ j,(U j).card*(a j)^b := by
  choose M m l e using choose_rate p h U
  refine ⟨M,m,fun j i z => l i j z,?_⟩
  have g := sum_le_sum (s:=univ) fun i _ => e i
  rw [sum_add_distrib,sum_const,card_univ,nsmul_eq_mul,mul_one,sum_comm] at g
  simpa only [sum_ite_mem,univ_inter,sum_const,nsmul_eq_mul] using g

-- 每层的次数只需压低一次，之后只出现几何级数。
def exponent (d : ℕ) := log (3/2)/((d:ℝ)*log 2)
variable {d : ℕ}

theorem expo (D : 1 ≤ d) : 0 < exponent d ∧ exponent d ≤ 1 := by
  have y := log_pos (by norm_num : (1:ℝ)<2)
  have l : 1 ≤ (d:ℝ) := by exact_mod_cast D
  unfold exponent
  refine ⟨div_pos (log_pos (by norm_num)) (by positivity),?_⟩
  rw [div_le_iff₀ (by positivity),one_mul]
  exact (log_le_log (by norm_num : (0:ℝ)<3/2) (by norm_num : (3:ℝ)/2 ≤ 2)).trans
    (le_mul_of_one_le_left y.le l)

theorem power_level (D : 1 ≤ d) (j : ℕ) :
    (((2:ℝ)^j)^d)^(exponent d) = (3/2:ℝ)^j := by
  have e := log_pos (by norm_num : (1:ℝ)<2)
  rw [← Real.log_injOn_pos.eq_iff (by exact Set.mem_Ioi.mpr (by positivity)) (by exact Set.mem_Ioi.mpr (by positivity)),log_rpow (by positivity),
    log_pow,log_pow,log_pow]
  unfold exponent
  field_simp

theorem vary (D : 1 ≤ d) (j : ℕ) {u : ℝ} (hu : 0 ≤ u) :
    u^(exponent d) ≤ (3/2:ℝ)^j*(1+u/((2:ℝ)^j)^d) := by
  let v := ((2:ℝ)^j)^d
  have vp : 0 < v := by unfold v; positivity
  have le : (u/v)^(exponent d) ≤ 1+u/v := by
    rcases le_total (u/v) 1 with x|x
    · exact (rpow_le_one (by positivity) x (expo D).1.le).trans (le_add_of_nonneg_right (by positivity))
    · exact (rpow_le_self_of_one_le x (expo D).2).trans (le_add_of_nonneg_left zero_le_one)
  rw [← power_level D]
  apply le_trans _ (mul_le_mul_of_nonneg_left le (rpow_nonneg vp.le _))
  rw [← Real.mul_rpow vp.le (div_nonneg hu vp.le),mul_div_cancel₀ _ vp.ne']

end
end EpsNets3D.Transversals.GridEntropy
