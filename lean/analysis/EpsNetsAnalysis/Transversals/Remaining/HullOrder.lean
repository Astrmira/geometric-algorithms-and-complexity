module

public import EpsNetsAnalysis.Transversals.Remaining.HullPrice
public import EpsNetsAnalysis.Transversals.Remaining.RecordSpatial

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} {m : ℕ} {R : I → J → Prop} {S : Finset I}

open Filter Topology
abbrev Score := Space 3 →ₗ[ℝ] ℝ

def Refines (v : I → Space 3) (a b : Score) :=
  ∀ i j, a (v i) < a (v j) → b (v i) < b (v j)

theorem Refines.trans {v : I → Space 3} {a b c : Score}
    (h : Refines v a b) (g : Refines v b c) : Refines v a c :=
  fun i j r => g i j (h i j r)

theorem Refines.tie {v : I → Space 3} {a b : Score}
    (h : Refines v a b) {i j : I} (g : b (v i) = b (v j)) : a (v i) = a (v j) := by
  rcases lt_trichotomy (a (v i)) (a (v j)) with p|p|p
  · exact (g.not_lt (h i j p)).elim
  · exact p
  · exact (g.symm.not_lt (h j i p)).elim

variable [Fintype I]

theorem refine_score (v : I → Space 3) (a b : Score) :
    ∃ c, Refines v a c ∧ ∀ i j, c (v i) = c (v j) → b (v i) = b (v j) := by
  have u : ∀ᶠ t : ℝ in 𝓝[>] 0, Refines v a (a+t • b) := by
    unfold Refines
    refine eventually_all.mpr fun i => eventually_all.mpr fun j => ?_
    by_cases h : a (v i) < a (v j)
    · have e : Continuous (fun t : ℝ => (a+t • b) (v j)-(a+t • b) (v i)) := by
        simp only [LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul];fun_prop
      have z := ((e.tendsto 0).mono_left (nhdsWithin_le_nhds (s:=Set.Ioi (0:ℝ)))).eventually_const_lt
        (show 0 < (a+(0:ℝ) • b) (v j)-(a+(0:ℝ) • b) (v i) by simp [sub_pos,h])
      exact z.mono fun t l _ => sub_pos.mp l
    exact Eventually.of_forall fun _ g => (h g).elim
  obtain ⟨t,g,r⟩ := (u.and (show ∀ᶠ t : ℝ in 𝓝[>] 0, 0 < t from self_mem_nhdsWithin)).exists
  refine ⟨_,g,fun i j z => ?_⟩
  have h := g.tie z
  simp only [LinearMap.add_apply,LinearMap.smul_apply,smul_eq_mul,h,add_right_inj] at z
  exact mul_left_cancel₀ (ne_of_gt (show 0 < t from r)) z

theorem order_score {v : I → Space 3} (e : Function.Injective v) (a : Score) :
    ∃ b, Refines v a b ∧ Function.Injective (fun i => b (v i)) := by
  let c : Fin 3 → Score := fun i => (EuclideanSpace.proj i).toLinearMap
  obtain ⟨u,p,g⟩ := refine_score v a (c 0)
  obtain ⟨w,q,h⟩ := refine_score v u (c 1)
  obtain ⟨b,r,k⟩ := refine_score v w (c 2)
  refine ⟨b,(p.trans q).trans r,fun i j t => e ?_⟩
  have d := r.tie t
  ext l
  fin_cases l
  · exact g i j (q.tie d)
  · exact h i j d
  · exact k i j t

end
end EpsNets3D.Transversals.Records
