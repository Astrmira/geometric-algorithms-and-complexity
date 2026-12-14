module

public import EpsNetsAnalysis.Transversals.NetGraph.Plans

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I] {P : I → ℂ} {G : Graph I} {S : Finset I}


/-- 所有可行图与同一张必选边图比较。 -/
def rest (d : I → I → ℝ) (G : Graph I) : Graph I where
  adj i := G.adj i \ (forced d).adj i
  symm := by
    intro i j
    simp only [mem_sdiff,G.symm i j,(forced d).symm i j]
  free := fun i e => G.free i (mem_sdiff.mp e).1

theorem split_cost (h : good d G) : total (forced d) + total (rest d G) = total G :=
  mass_cut G.adj (forced d).adj (mandatory h)

theorem rest_ok (h : good d G) (i : I) : Completes d i ((rest d G).adj i) := by
  have e : (forced d).adj i ∪ (rest d G).adj i = G.adj i := by
    ext j
    simp only [mem_union,rest,mem_sdiff]
    have b := fun m => mandatory h i (show j ∈ (forced d).adj i from m)
    tauto
  unfold Completes;rw [e];exact h i

def tight (d : I → I → ℝ) (G : Graph I) (i : I) :=
  ((rest d G).adj i).card = need d i

def common (d : I → I → ℝ) (G : Graph I) : Graph I where
  adj i := ((rest d G).adj i).filter fun j => tight d G i ∧ tight d G j
  symm := by
    intro i j
    simp only [mem_filter,(rest d G).symm i j]
    tauto
  free := fun i e => (rest d G).free i (mem_filter.mp e).1

theorem contributes (a : Small d) (h : good d G) (i : I) :
    (common d G).adj i ⊆ (available d).adj i := by
  intro j m
  obtain ⟨e,p,q⟩ := mem_filter.mp m
  have n : i ≠ j := fun g => G.free i (g.symm ▸ (mem_sdiff.mp e).1)
  exact mem_filter.mpr ⟨mem_univ _,n,(mem_sdiff.mp e).2,
    ⟨_,(minimal_iff a).mpr ⟨rest_ok h i,p⟩,e⟩,
    ⟨_,(minimal_iff a).mpr ⟨rest_ok h j,q⟩,((rest d G).symm i j).mp e⟩⟩

theorem deg_le (a : Small d) (G : Graph I) (i : I) : ((common d G).adj i).card ≤ 4 := by
  by_cases t : tight d G i
  · exact (card_filter_le ..).trans ((show _ = need d i from t).trans_le (need_four a i))
  simp [common,t]

def extra (d : I → I → ℝ) (G : Graph I) (i : I) :=
  if tight d G i then ∅ else (rest d G).adj i

theorem extra_rows (a : Small d) (h : good d G) :
    mass (extra d G) + 5 * ∑ i, need d i ≤ 5 * total (rest d G) := by
  unfold total mass
  rw [mul_sum,mul_sum,← sum_add_distrib]
  apply sum_le_sum
  intro i _
  have q := need_four a i
  have u := need_le a (rest_ok h i)
  unfold extra tight
  split
  · rw [card_empty];omega
  · omega

theorem rest_bound (d : I → I → ℝ) (G : Graph I) :
    total (rest d G) ≤ total (common d G) + 2 * mass (extra d G) := by
  have sub (i : I) : (rest d G).adj i ⊆
      (common d G).adj i ∪ (extra d G i ∪ reverse (extra d G) i) := by
    intro j e
    by_cases p : tight d G i
    · by_cases q : tight d G j
      · exact mem_union_left _ (mem_filter.mpr ⟨e,p,q⟩)
      exact mem_union_right _ (mem_union_right _ (mem_reverse.mpr
        (by rw [extra,ite_eq_right q];exact ((rest d G).symm i j).mp e)))
    exact mem_union_right _ (mem_union_left _ (by rw [extra,ite_eq_right p];exact e))
  have g := (mass_le sub).trans (mass_add.trans (add_le_add le_rfl mass_add))
  rw [mass_reverse] at g
  rw [two_mul]
  exact g

end
end EpsNets3D.Transversals.NetGraph
