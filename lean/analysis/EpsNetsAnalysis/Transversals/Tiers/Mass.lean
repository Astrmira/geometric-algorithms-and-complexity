module

public import EpsNetsAnalysis.Transversals.Tiers.Table

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

def core (w : Site I r → ℝ) := ∑ i : I, w (.inl i)
def layer (w : Site I r → ℝ) (q : ℕ) :=
  ∑ T ∈ univ.filter (fun T : Target I r => T.val.card=q), w (.inr T)
def allT (w : Site I r → ℝ) := ∑ T : Target I r, w (.inr T)

theorem total (w : Site I r → ℝ) : (∑ i,w i) = core w + allT w := Fintype.sum_sum_type _

theorem posT (h : ∀ i, 0 ≤ w i) : 0 ≤ layer w q :=
  sum_nonneg fun _ _ => h _

theorem combined (h : ∀ i, 0 ≤ w i) (d : q ≠ k) :
    layer w q+layer w k ≤ allT w := by
  unfold layer allT
  rw [←sum_union (by
    rw [disjoint_left]
    intro i a b
    exact d ((mem_filter.mp a).2.symm.trans (mem_filter.mp b).2))]
  exact sum_le_univ_sum_of_nonneg fun i => h _

theorem core_load (w : Site I r → ℝ) (i : I) :
    load (Table I r) w (.inl i) = core w := by
  rw [load,sum_filter,Fintype.sum_sum_type]
  simp [Table,core]

/-- 用未排除的核心指标描述一条目标约束。 -/
theorem load_set (w : Site I r → ℝ) (a : 1 ≤ q) (b : q ≤ r) (l : S.card+q=Fintype.card I) :
    ∃ T : Target I r, load (Table I r) w (.inr T) =
      (∑ i ∈ S,w (.inl i)) + layer w q := by
  have e : Sᶜ.card=q := by rw [card_compl];omega
  refine ⟨⟨Sᶜ,by rw [e];exact ⟨a,b⟩⟩,?_⟩
  rw [load,sum_filter,Fintype.sum_sum_type]
  simp [Table,layer,sum_filter,e,sum_ite_mem]

theorem load_top (f : Feasible (Table I r) w) (a : 1 ≤ q) (b : q ≤ r)
    (l : k+q=Fintype.card I) :
    (Fintype.card I:ℝ)*(1-layer w q) ≤ k*core w := by
  have t : k ≤ (univ:Finset I).card := by rw [card_univ];omega
  rw [←card_univ,core]
  apply average _ t
  intro S _ g
  obtain ⟨T,h⟩ := load_set w a b (g ▸ l)
  rw [sub_le_iff_le_add,←h]
  exact f.hit _

end
end EpsNets3D.Transversals.Tier
