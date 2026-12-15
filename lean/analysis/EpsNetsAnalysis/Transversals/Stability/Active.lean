module

public import EpsNetsAnalysis.Transversals.Remaining.SiteForm

@[expose] public section

namespace EpsNets3D.Transversals.Stability
noncomputable section
open scoped Classical
open Finset Nav Filter Topology

variable {A E : Type} [NormedAddCommGroup E] [NormedSpace ℝ E]
  [FiniteDimensional ℝ E] {L : A → E →ₗ[ℝ] ℝ} {s : A → ℝ}


def rowMap (L : A → E →ₗ[ℝ] ℝ) (S : Finset A) : E →ₗ[ℝ] (S → ℝ) :=
  LinearMap.pi fun i => L i.val

def Free (L : A → E →ₗ[ℝ] ℝ) :=
  ∀ S : Finset A, S.card ≤ Module.finrank ℝ E → Function.Surjective (rowMap L S)

def Pattern (L : A → E →ₗ[ℝ] ℝ) (s : A → ℝ) :=
  ∃ x, ∀ i, 0 < s i * L i x

theorem Free.bound (h : Free L) {x : E} (p : x ≠ 0)
    {S : Finset A} (z : ∀ i ∈ S, L i x = 0) : S.card < Module.finrank ℝ E := by
  by_contra! t
  obtain ⟨T,d,e⟩ := exists_subset_card_eq t
  have n : Module.finrank ℝ E = Module.finrank ℝ (T → ℝ) := by
    rw [Module.finrank_pi,Fintype.card_coe,e]
  have a := (LinearMap.injective_iff_surjective_of_finrank_eq_finrank n).mpr (h T e.le)
  apply p
  apply a
  rw [map_zero]
  exact funext fun i => z _ (d i.property)

variable [Fintype A]

theorem Free.repair (h : Free L) (r : ∀ i, s i ≠ 0)
    {x : E} (p : x ≠ 0) (z : ∀ i, 0 ≤ s i * L i x) : Pattern L s := by
  let T := univ.filter (fun i => L i x = 0)
  have l : T.card ≤ Module.finrank ℝ E := (h.bound p fun i m => (mem_filter.mp m).2).le
  obtain ⟨y,q⟩ := h T l (fun i => s i.val)
  have a : ∀ᶠ t : ℝ in 𝓝[>] 0, ∀ i, 0 < s i * L i (x+t • y) := by
    rw [eventually_all]
    intro i
    simp only [map_add,map_smul,smul_eq_mul]
    by_cases d : L i x = 0
    · have e : L i y = s i := congrFun q ⟨i,mem_filter.mpr ⟨mem_univ _,d⟩⟩
      filter_upwards [self_mem_nhdsWithin] with t k
      change 0 < t at k
      rw [d,e,zero_add,mul_left_comm]
      exact mul_pos k (mul_self_pos.mpr (r i))
    have b : 0 < s i * (L i x + 0 * L i y) := by
      simpa using lt_of_le_of_ne (z i) (mul_ne_zero (r i) d).symm
    exact (show Continuous (fun t : ℝ => s i * (L i x + t * L i y)) by fun_prop).continuousWithinAt
      (isOpen_Ioi.mem_nhds b)
  obtain ⟨t,k⟩ := a.exists
  exact ⟨_,k⟩

theorem Free.normalized [Nonempty A] (h : Free L) (r : ∀ i, s i ≠ 0) :
    Pattern L s ↔ ∃ x ∈ Metric.sphere (0:E) 1, ∀ i, 0 ≤ s i * L i x := by
  constructor
  · rintro ⟨x,z⟩
    have p : x ≠ 0 := by
      obtain ⟨i⟩ := ‹Nonempty A›
      rintro rfl
      simpa using z i
    have q := norm_pos_iff.mpr p
    refine ⟨‖x‖⁻¹ • x,?_,fun i => ?_⟩
    · rw [Metric.mem_sphere,dist_zero_right,norm_smul,Real.norm_eq_abs,abs_of_pos (by positivity),
        inv_mul_cancel₀ q.ne']
    rw [map_smul,smul_eq_mul,mul_left_comm]
    exact (mul_pos (by positivity) (z i)).le
  rintro ⟨x,e,z⟩
  exact h.repair r (by intro u; simp [u] at e) z

end
end EpsNets3D.Transversals.Stability
