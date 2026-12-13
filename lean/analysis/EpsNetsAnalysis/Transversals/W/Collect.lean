module

public import EpsNetsAnalysis.Transversals.W.Due

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

variable {m : Book I}

theorem far_slice (a : Plan z m) (T : I) {k : ℕ} (h : k+3 < g.D) :
    (∑ j ∈ range g.D, remoteCost z m (k+3) j T) ≤ 192 * paid (m k) T := by
  have sum_gate_range :
      (∑ j ∈ range g.D, gate (j+3 ≤ k+3) (paid (m j) T)) =
        ∑ j ∈ range (k+1), paid (m j) T := by
    have cut : ((range g.D).filter fun j => j+3 ≤ k+3) = range (k+1) := by
      ext j
      simp only [mem_filter,mem_range];omega
    rw [← cut,sum_filter]
    apply sum_congr rfl
    intro j _
    by_cases e : j+3 ≤ k+3 <;> simp [gate,e]
  have far := sum_congr (s₁ := (univ : Finset Bool)) rfl fun d _ => a.far k (by omega) T d
  rw [← mul_sum,← sum_mul] at far
  unfold remoteCost
  simp_rw [← mul_gate]
  rw [← mul_sum,sum_gate_range,price,div_mul_eq_mul_div,mul_comm,far]
  have eq : (∑ d : Bool, m k T (some d)) * (192*(width (k+3):ℝ)) / width (k+3) =
      192 * ∑ d : Bool, m k T (some d) := by
    have he := (wp' (k+3)).ne'
    field_simp
  rw [eq,paid,Fintype.sum_option]
  exact mul_le_mul_of_nonneg_left (le_add_of_nonneg_left (a.pos k T none)) (by norm_num)

theorem remote_limit (a : Plan z m) (T : I) :
    (∑ k ∈ range g.D, ∑ j ∈ range g.D, remoteCost z m k j T) ≤ 192 := by
  let f := fun k => ∑ j ∈ range g.D, remoteCost z m k j T
  have zero : (∑ k ∈ range 3, f k) = 0 := by
    apply sum_eq_zero
    intro k h
    have hk := mem_range.mp h
    exact sum_eq_zero fun j _ => gate_off (show ¬j+3 ≤ k by omega) _
  have he : (∑ k ∈ range g.D, f k) = ∑ k ∈ range (g.D-3), f (3+k) := by
    have h := sum_range_add f 3 (g.D-3)
    have := g.four
    rwa [show 3+(g.D-3) = g.D by omega,zero,zero_add] at h
  change (∑ k ∈ range g.D, f k) ≤ _
  rw [he]
  have ea : (∑ k ∈ range (g.D-3), f (3+k)) ≤ ∑ k ∈ range (g.D-3), 192 * paid (m k) T := by
    apply sum_le_sum
    intro k hk
    rw [Nat.add_comm]
    have := mem_range.mp hk
    exact far_slice a T (by omega)
  apply ea.trans
  rw [← mul_sum]
  apply mul_le_of_le_one_right (by norm_num)
  exact (sum_le_sum_of_subset_of_nonneg (range_mono (Nat.sub_le _ _))
    (fun i _ _ => a.nonneg i T)).trans (a.total T).le

/-- 固定来源矩形和尺度，六个见证点各有至多 32w 个目标。 -/
theorem corner_limit (a : Plan z m) :
    (∑ T, ∑ k ∈ range g.D, ∑ j ∈ range g.D, cornerCost z m k j T) ≤
      192 * (Fintype.card I:ℝ) := by
  have single (k S) :
      (∑ T, gate (hot z k S T) (paid (m k) S)) / width k ≤ 192 * paid (m k) S := by
    rw [sum_gate,div_le_iff₀ (wp' k)]
    have lim : (((univ.filter (hot z k S)).card:ℝ)) ≤ 192 * width k := by
      exact_mod_cast hot_bound z k S
    exact (mul_le_mul_of_nonneg_right lim (a.nonneg k S)).trans_eq (by ring)
  unfold cornerCost price
  simp_rw [← mul_sum,a.total,mul_one]
  rw [sum_comm]
  have step (k) :
      (∑ T, (∑ S, gate (hot z k S T) (paid (m k) S)) / width k) ≤
        ∑ S, 192 * paid (m k) S := by
    simp only [div_eq_mul_inv,← sum_mul]
    rw [sum_comm,sum_mul]
    exact sum_le_sum fun S _ => by simpa only [div_eq_mul_inv] using single k S
  apply le_trans (sum_le_sum fun k _ => step k)
  rw [sum_comm]
  simp only [← mul_sum,a.total,mul_one,sum_const,card_univ,nsmul_eq_mul]
  exact le_of_eq (mul_comm _ _)

theorem due_limit (a : Plan z m) :
    (∑ T, ∑ k ∈ range g.D, ∑ j ∈ range g.D, due z m k j T) ≤
      896*(Fintype.card I:ℝ) := by
  have one (T) :
      (∑ k ∈ range g.D, ∑ j ∈ range g.D, due z m k j T) ≤
        (∑ k ∈ range g.D, ∑ j ∈ range g.D, cornerCost z m k j T) + 704 := by
    have tie := near_limit a T 0 (c := 128) (by norm_num)
      (fun k => ∑ d, crossing z k (m k) T d) (fun k h => (a.budget k).cross T h)
    have adj (i) := near_limit a T i (c := 192) (by norm_num)
      (fun k => ∑ d, load z k (m k) T d) (fun k h => (a.budget k).all T h)
    simp_rw [due_eq,sum_add_distrib]
    linarith only [tie,adj 1,adj 2,remote_limit a T]
  apply le_trans (sum_le_sum fun T _ => one T)
  rw [sum_add_distrib,sum_const,card_univ,nsmul_eq_mul]
  linarith only [corner_limit a]

end
end EpsNets3D.Transversals.W
