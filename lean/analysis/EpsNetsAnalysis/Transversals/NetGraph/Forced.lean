module

public import EpsNetsAnalysis.Transversals.NetGraph.Dual
public import EpsNetsAnalysis.Transversals.NetGraph.Words

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I] {P : I → ℂ}

/-- 从最靠近目标的其他站点出发，只能直接转到目标。允许多个点并列。 -/
def close (d : I → I → ℝ) (u v : I) :=
  u ≠ v ∧ ∀ k, k ≠ v → d u v ≤ d k v

def forced (d : I → I → ℝ) : Graph I where
  adj u := univ.filter fun v => close d u v ∨ close d v u
  symm := by
    intro i j
    simp only [mem_filter,mem_univ,true_and,or_comm]
  free := by
    intro i e
    exact ((mem_filter.mp e).2.elim And.left And.left) rfl

theorem forced_iff : v ∈ (forced d).adj u ↔ close d u v ∨ close d v u := by
  simp [forced]

omit [Fintype I] in
theorem required {G : I → Finset I} (r : Directed d G)
    (h : close d u v) : v ∈ G u := by
  obtain ⟨x,m,n⟩ := (r u).2 v h.1.symm
  have e : x=v := by
    by_contra t
    exact n.not_ge (h.2 x t)
  exact e ▸ m

theorem mandatory {G : Graph I} (r : good d G) (u : I) :
    (forced d).adj u ⊆ G.adj u := by
  intro v m
  rcases forced_iff.mp m with h|h
  · exact required r h
  exact (G.symm _ _).mpr (required r h)

theorem forced_lower [Nontrivial I] (d : I → I → ℝ) : Fintype.card I ≤ total (forced d) := by
  have e (i : I) : 1 ≤ ((forced d).adj i).card := by
    obtain ⟨j,n⟩ := exists_ne i
    obtain ⟨k,m,h⟩ := exists_min_image (univ.erase i) (fun t => d t i)
      ⟨j,mem_erase.mpr ⟨n,mem_univ _⟩⟩
    exact one_le_card.mpr ⟨k,forced_iff.mpr (Or.inr ⟨(mem_erase.mp m).1,
      fun l v => h l (mem_erase.mpr ⟨v,mem_univ _⟩)⟩)⟩
  simpa [total,mass] using sum_le_sum (s:=univ) (fun i _ => e i)

def Completes (d : I → I → ℝ) (i : I) (S : Finset I) :=
  Row d i ((forced d).adj i ∪ S)

def plans (d : I → I → ℝ) (i : I) :=
  (subsets I 4).filter (Completes d i)

theorem plan_iff {s : Finset I} : s ∈ plans d u ↔ s.card ≤ 4 ∧ Completes d u s := by
  rw [plans,mem_filter,mem_subsets]

def Small (d : I → I → ℝ) := ∀ i, (plans d i).Nonempty

theorem four (a : Function.Injective P) : Small (metric P) := by
  intro i
  let x := fun j => P j-P i
  have v : ∀ j ∈ univ.erase i, x j ≠ 0 := fun j m => sub_ne_zero.mpr (a.ne (mem_erase.mp m).1)
  obtain ⟨s,sub,b,g⟩ := Planar.residual v
  refine ⟨s,plan_iff.mpr ⟨b,?_,?_⟩⟩
  · intro h
    exact (mem_union.mp h).elim ((forced _).free i)
      (fun t => (mem_erase.mp (sub t)).1 rfl)
  intro j n
  obtain ⟨k,m,t⟩ := g j (mem_erase.mpr ⟨n,mem_univ _⟩)
  refine ⟨k,?_,?_⟩
  · rcases m with h|h
    · exact mem_union_right _ h
    refine mem_union_left _ (forced_iff.mpr (.inr ⟨(mem_erase.mp h.1).1,?_⟩))
    intro w hw
    simpa [metric,x,dist_eq_norm] using h.2 w (mem_erase.mpr ⟨hw,mem_univ _⟩)
  rw [metric,metric,dist_comm (P i)]
  simpa [x,dist_eq_norm] using t

end
end EpsNets3D.Transversals.NetGraph
